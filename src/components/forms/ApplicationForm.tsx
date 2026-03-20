// This file handles ApplicationForm.tsx logic.
import { useState } from 'react';
import type { ApplicationFormValues } from '../../types';
import Card from '../ui/Card';
import FormField from './FormField';
import TextInput from './TextInput';
import NumberInput from './NumberInput';
import DateInput from './DateInput';
import StatusSelect from './StatusSelect';
import NotesTextarea from './NotesTextarea';
import FormActions from './FormActions';

interface ApplicationFormProps {
  initialValues: ApplicationFormValues;
  submitLabel: string;
  onSubmit: (values: ApplicationFormValues) => Promise<{ ok: boolean; message?: string }>;
  onCancel: () => void;
}

type FormErrors = Partial<Record<keyof ApplicationFormValues | 'form', string>>;

function validate(values: ApplicationFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.company.trim()) {
    errors.company = 'Company is required.';
  }

  if (!values.role.trim()) {
    errors.role = 'Role is required.';
  }

  if (!values.dateApplied) {
    errors.dateApplied = 'Date applied is required.';
  }

  if (values.jobLink && !/^https?:\/\//i.test(values.jobLink)) {
    errors.jobLink = 'Job link should start with http:// or https://';
  }

  const min = values.salaryMin ? Number(values.salaryMin) : null;
  const max = values.salaryMax ? Number(values.salaryMax) : null;

  if (min !== null && Number.isNaN(min)) {
    errors.salaryMin = 'Minimum salary is not a number.';
  }

  if (max !== null && Number.isNaN(max)) {
    errors.salaryMax = 'Maximum salary is not a number.';
  }

  if (min !== null && max !== null && min > max) {
    errors.salaryMax = 'Maximum salary must be greater than minimum salary.';
  }

  return errors;
}

export default function ApplicationForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel
}: ApplicationFormProps): JSX.Element {
  const [values, setValues] = useState<ApplicationFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  function setField<K extends keyof ApplicationFormValues>(key: K, value: ApplicationFormValues[K]): void {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    // We validate first so user gets instant feedback.
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const result = await onSubmit(values);
    setIsSubmitting(false);

    if (!result.ok) {
      setErrors({ form: result.message ?? 'Could not save this application.' });
    }
  }

  return (
    <Card className="form-card">
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <FormField label="Company" required error={errors.company}>
            <TextInput
              value={values.company}
              placeholder="Company name"
              onChange={(event) => setField('company', event.target.value)}
            />
          </FormField>

          <FormField label="Role" required error={errors.role}>
            <TextInput
              value={values.role}
              placeholder="Job title"
              onChange={(event) => setField('role', event.target.value)}
            />
          </FormField>

          <FormField label="Job Link" error={errors.jobLink} className="full">
            <TextInput
              value={values.jobLink}
              placeholder="https://company.com/job"
              onChange={(event) => setField('jobLink', event.target.value)}
            />
          </FormField>

          <FormField label="Salary Min" error={errors.salaryMin}>
            <NumberInput
              value={values.salaryMin}
              placeholder="Optional"
              onChange={(event) => setField('salaryMin', event.target.value)}
            />
          </FormField>

          <FormField label="Salary Max" error={errors.salaryMax}>
            <NumberInput
              value={values.salaryMax}
              placeholder="Optional"
              onChange={(event) => setField('salaryMax', event.target.value)}
            />
          </FormField>

          <FormField label="Status">
            <StatusSelect value={values.status} onChange={(status) => setField('status', status)} />
          </FormField>

          <FormField label="Date Applied" required error={errors.dateApplied}>
            <DateInput value={values.dateApplied} onChange={(event) => setField('dateApplied', event.target.value)} />
          </FormField>

          <FormField label="Follow-up Date">
            <DateInput value={values.followUpDate} onChange={(event) => setField('followUpDate', event.target.value)} />
          </FormField>

          <FormField label="Notes" className="full">
            <NotesTextarea
              value={values.notes}
              placeholder="Extra context, interview notes, reminders..."
              onChange={(event) => setField('notes', event.target.value)}
            />
          </FormField>
        </div>

        {errors.form ? <p className="inline-error">{errors.form}</p> : null}

        <FormActions submitLabel={submitLabel} isSubmitting={isSubmitting} onCancel={onCancel} />
      </form>
    </Card>
  );
}
