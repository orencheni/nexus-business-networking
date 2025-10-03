'use client';

import { useState, useCallback, createContext, useContext } from 'react';
import { cn } from '@/lib/utils';
import ActionButton from './ActionButton';

type FormFieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'file'
  | 'date'
  | 'number';

type ValidationRule = {
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'email' | 'custom';
  value?: unknown;
  message: string;
  validator?: (value: unknown) => boolean;
};

interface BaseFormField {
  name: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  helpText?: string;
  validation?: ValidationRule[];
  dependsOn?: {
    field: string;
    value: unknown;
    condition?: 'equals' | 'notEquals' | 'contains' | 'notContains';
  };
}

interface SelectField extends BaseFormField {
  type: 'select';
  options: SelectOption[];
  multiple?: boolean;
}

interface RadioField extends BaseFormField {
  type: 'radio';
  options: SelectOption[];
}

interface CheckboxField extends BaseFormField {
  type: 'checkbox';
  options?: SelectOption[];
}

interface FileField extends BaseFormField {
  type: 'file';
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
}

export type FormField = BaseFormField | SelectField | RadioField | CheckboxField | FileField;

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface FormGroup {
  id: string;
  title?: string;
  description?: string;
  fields: string[]; // Field names in this group
}

interface FormSchema {
  fields: FormField[];
  layout?: 'vertical' | 'horizontal' | 'grid';
  groups?: FormGroup[];
}

interface SmartFormProps {
  schema: FormSchema;
  initialValues?: Record<string, unknown>;
  onSubmit: (values: Record<string, unknown>) => Promise<void> | void;
  onChange?: (values: Record<string, unknown>) => void;
  validationMode?: 'onChange' | 'onBlur' | 'onSubmit';
  submitLabel?: string;
  loading?: boolean;
  className?: string;
}

interface FormContextType {
  values: Record<string, unknown>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  setValue: (name: string, value: unknown) => void;
  setError: (name: string, error: string) => void;
  updateTouched: (name: string, touched: boolean) => void;
  validationMode: 'onChange' | 'onBlur' | 'onSubmit';
}

const FormContext = createContext<FormContextType | null>(null);

export function useFormField(name: string) {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormField must be used within a SmartForm');
  }

  return {
    value: context.values[name] || '',
    error: context.errors[name],
    touched: context.touched[name] || false,
    setValue: (value: unknown) => context.setValue(name, value),
    setError: (error: string) => context.setError(name, error),
    setTouched: (touched: boolean) => context.updateTouched(name, touched)
  };
}

export default function SmartForm({
  schema,
  initialValues = {},
  onSubmit,
  onChange,
  validationMode = 'onChange',
  submitLabel = 'Submit',
  loading = false,
  className
}: SmartFormProps) {
  const [values, setValues] = useState<Record<string, unknown>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = useCallback((name: string, value: unknown) => {
    const field = schema.fields.find(f => f.name === name);
    if (!field || !field.validation) return;

    for (const rule of field.validation) {
      let isValid = true;
      const errorMessage = rule.message;

      switch (rule.type) {
        case 'required':
          isValid = value !== undefined && value !== null && value !== '';
          break;
        case 'minLength':
          isValid = String(value).length >= Number(rule.value);
          break;
        case 'maxLength':
          isValid = String(value).length <= Number(rule.value);
          break;
        case 'pattern':
          isValid = new RegExp(String(rule.value)).test(String(value));
          break;
        case 'email':
          isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value));
          break;
        case 'custom':
          isValid = rule.validator ? rule.validator(value) : true;
          break;
      }

      if (!isValid) {
        setErrors(prev => ({ ...prev, [name]: errorMessage }));
        return;
      }
    }

    // Clear error if validation passes
    setErrors(prev => ({ ...prev, [name]: '' }));
  }, [schema.fields]);

  const setValue = useCallback((name: string, value: unknown) => {
    const newValues = { ...values, [name]: value };
    setValues(newValues);

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    // Run validation if mode allows
    if (validationMode === 'onChange') {
      validateField(name, value);
    }

    onChange?.(newValues);
  }, [values, errors, validationMode, onChange, validateField]);

  const setError = useCallback((name: string, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  }, []);

  const updateTouched = useCallback((name: string, touchedValue: boolean) => {
    setTouched(prev => ({ ...prev, [name]: touchedValue }));

    // Run validation on blur
    if (touchedValue && validationMode === 'onBlur') {
      validateField(name, values[name]);
    }
  }, [values, validationMode, validateField]);

  const validateAll = () => {
    const newErrors: Record<string, string> = {};

    schema.fields.forEach(field => {
      if (field.validation) {
        const value = values[field.name];
        for (const rule of field.validation) {
          let isValid = true;

          switch (rule.type) {
            case 'required':
              isValid = value !== undefined && value !== null && value !== '';
              break;
            case 'minLength':
              isValid = String(value).length >= Number(rule.value);
              break;
            case 'maxLength':
              isValid = String(value).length <= Number(rule.value);
              break;
            case 'pattern':
              isValid = new RegExp(String(rule.value)).test(String(value));
              break;
            case 'email':
              isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value));
              break;
            case 'custom':
              isValid = rule.validator ? rule.validator(value) : true;
              break;
          }

          if (!isValid) {
            newErrors[field.name] = rule.message;
            break;
          }
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched: Record<string, boolean> = {};
    schema.fields.forEach(field => {
      allTouched[field.name] = true;
    });
    setTouched(allTouched);

    // Validate all fields
    if (!validateAll()) {
      return;
    }

    try {
      await onSubmit(values);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const shouldShowField = (field: FormField) => {
    if (!field.dependsOn) return true;

    const { field: depField, value: depValue, condition = 'equals' } = field.dependsOn;
    const currentValue = values[depField];

    switch (condition) {
      case 'equals':
        return currentValue === depValue;
      case 'notEquals':
        return currentValue !== depValue;
      case 'contains':
        return Array.isArray(currentValue) ? currentValue.includes(depValue) : false;
      case 'notContains':
        return Array.isArray(currentValue) ? !currentValue.includes(depValue) : true;
      default:
        return true;
    }
  };

  const contextValue: FormContextType = {
    values,
    errors,
    touched,
    setValue,
    setError,
    updateTouched,
    validationMode
  };

  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={handleSubmit} className={cn("space-y-6", className)}>
        {/* Form Groups */}
        {schema.groups ? (
          schema.groups.map(group => (
            <div key={group.id} className="space-y-4">
              {group.title && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{group.title}</h3>
                  {group.description && (
                    <p className="text-sm text-gray-600 mt-1">{group.description}</p>
                  )}
                </div>
              )}
              <div className={cn(
                "space-y-4",
                schema.layout === 'grid' && "grid grid-cols-1 md:grid-cols-2 gap-4"
              )}>
                {group.fields.map(fieldName => {
                  const field = schema.fields.find(f => f.name === fieldName);
                  return field && shouldShowField(field) ? (
                    <FormFieldRenderer key={field.name} field={field} />
                  ) : null;
                })}
              </div>
            </div>
          ))
        ) : (
          /* Ungrouped fields */
          <div className={cn(
            "space-y-4",
            schema.layout === 'grid' && "grid grid-cols-1 md:grid-cols-2 gap-4"
          )}>
            {schema.fields.filter(shouldShowField).map(field => (
              <FormFieldRenderer key={field.name} field={field} />
            ))}
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <ActionButton
            type="submit"
            variant="primary"
            loading={loading}
          >
            {submitLabel}
          </ActionButton>
        </div>
      </form>
    </FormContext.Provider>
  );
}

// Form Field Renderer Component
function FormFieldRenderer({ field }: { field: FormField }) {
  const { value, error, touched, setValue, setTouched } = useFormField(field.name);

  const handleChange = (newValue: unknown) => {
    setValue(newValue);
  };

  const handleBlur = () => {
    setTouched(true);
  };

  const showError = touched && error ? true : false;

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <FieldInput
        field={field}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        error={showError}
      />

      {field.helpText && !showError && (
        <p className="text-sm text-gray-500">{field.helpText}</p>
      )}

      {showError && error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

// Field Input Component
function FieldInput({
  field,
  value,
  onChange,
  onBlur,
  error
}: {
  field: FormField;
  value: unknown;
  onChange: (value: unknown) => void;
  onBlur: () => void;
  error?: boolean;
}) {
  const baseInputClass = cn(
    "w-full rounded-lg border px-3 py-2 text-sm transition-colors duration-200",
    error
      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500/20",
    "focus:outline-none focus:ring-2"
  );

  switch (field.type) {
    case 'text':
    case 'email':
    case 'password':
      return (
        <input
          type={field.type}
          value={String(value || '')}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={field.placeholder}
          disabled={field.disabled}
          className={baseInputClass}
        />
      );

    case 'number':
      return (
        <input
          type="number"
          value={value ? String(value) : ''}
          onChange={(e) => onChange(e.target.value ? Number(e.target.value) : undefined)}
          onBlur={onBlur}
          placeholder={field.placeholder}
          disabled={field.disabled}
          className={baseInputClass}
        />
      );

    case 'textarea':
      return (
        <textarea
          value={String(value || '')}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={field.placeholder}
          disabled={field.disabled}
          rows={4}
          className={cn(baseInputClass, "resize-none")}
        />
      );

    case 'date':
      return (
        <input
          type="date"
          value={String(value || '')}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          disabled={field.disabled}
          className={baseInputClass}
        />
      );

    case 'select':
      const selectField = field as SelectField;
      return (
        <select
          value={String(value || '')}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          disabled={field.disabled}
          multiple={selectField.multiple}
          className={baseInputClass}
        >
          <option value="">Select an option</option>
          {selectField.options.map(option => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
      );

    case 'checkbox':
      const checkboxField = field as CheckboxField;
      if (checkboxField.options) {
        // Multiple checkboxes
        return (
          <div className="space-y-2">
            {checkboxField.options.map(option => (
              <label key={option.value} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={Array.isArray(value) && value.includes(option.value)}
                  onChange={(e) => {
                    const currentValues = Array.isArray(value) ? value : [];
                    if (e.target.checked) {
                      onChange([...currentValues, option.value]);
                    } else {
                      onChange(currentValues.filter(v => v !== option.value));
                    }
                  }}
                  onBlur={onBlur}
                  disabled={field.disabled || option.disabled}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option.label}</span>
              </label>
            ))}
          </div>
        );
      } else {
        // Single checkbox
        return (
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={Boolean(value)}
              onChange={(e) => onChange(e.target.checked)}
              onBlur={onBlur}
              disabled={field.disabled}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{field.label}</span>
          </label>
        );
      }

    case 'radio':
      const radioField = field as RadioField;
      return (
        <div className="space-y-2">
          {radioField.options.map(option => (
            <label key={option.value} className="flex items-center space-x-2">
              <input
                type="radio"
                value={option.value}
                checked={value === option.value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                disabled={field.disabled || option.disabled}
                name={field.name}
                className="border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      );

    case 'file':
      const fileField = field as FileField;
      return (
        <input
          type="file"
          accept={fileField.accept}
          multiple={fileField.multiple}
          onChange={(e) => onChange(e.target.files)}
          onBlur={onBlur}
          disabled={field.disabled}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
      );

    default:
      return null;
  }
}
