import { zodResolver } from '@hookform/resolvers/zod';
import {
  Badge,
  Button,
  DatePicker,
  Form,
  InputNumber,
  Input,
  Modal,
  Select,
  Space,
  Switch,
  Typography,
} from 'antd';
import type { TFunction } from 'i18next';
import type { Dayjs } from 'dayjs';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import type { Appointment, AppointmentDraft, RecurrenceFrequency } from '../../appointments/types';
import {
  buildIsoFromInput,
  defaultRecurrenceRule,
  normalizeRecurrenceRule,
  toDateInputValue,
  toDateTimeInputValue,
} from '../../../lib/date';
import dayjs from '../../../lib/date';
import { appointmentColorPresets, defaultAppointmentColor } from '../../../theme/colors';
import { datePickerStyle } from '../../../theme/layout';

interface AppointmentFormModalProps {
  open: boolean;
  appointment: Appointment | null;
  initialRange: {
    start: Dayjs;
    end: Dayjs;
    allDay: boolean;
  } | null;
  onCancel: () => void;
  onSubmit: (draft: AppointmentDraft, id?: string) => void;
  onDelete: (id: string) => void;
}

const buildAppointmentSchema = (t: TFunction) =>
  z
    .object({
      title: z.string().trim().min(2, t('form.errors.titleMin')).max(90, t('form.errors.titleMax')),
      description: z.string().trim().max(600, t('form.errors.descriptionMax')),
      location: z.string().trim().max(120, t('form.errors.locationMax')),
      start: z.string().min(1, t('form.errors.startRequired')),
      end: z.string().min(1, t('form.errors.endRequired')),
      allDay: z.boolean(),
      color: z.string().min(1, t('form.errors.colorRequired')),
      recurrenceFrequency: z.enum(['none', 'daily', 'weekly', 'monthly', 'yearly']),
      recurrenceInterval: z
        .number()
        .int()
        .min(1, t('form.errors.recurrenceIntervalMin'))
        .max(30, t('form.errors.recurrenceIntervalMax')),
      recurrenceUntil: z.string().optional(),
    })
    .superRefine((values, ctx) => {
      const start = dayjs(values.start);
      const end = dayjs(values.end);

      if (!start.isValid()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['start'],
          message: t('form.errors.startInvalid'),
        });
      }

      if (!end.isValid()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['end'],
          message: t('form.errors.endInvalid'),
        });
      }

      if (start.isValid() && end.isValid() && !end.isAfter(start)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['end'],
          message: t('form.errors.endBeforeStart'),
        });
      }

      if (values.recurrenceFrequency === 'none') {
        return;
      }

      if (values.recurrenceUntil && !dayjs(values.recurrenceUntil).isValid()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['recurrenceUntil'],
          message: t('form.errors.recurrenceUntilInvalid'),
        });
      }

      if (
        values.recurrenceUntil &&
        dayjs(values.recurrenceUntil).isValid() &&
        start.isValid() &&
        dayjs(values.recurrenceUntil).endOf('day').isBefore(start)
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['recurrenceUntil'],
          message: t('form.errors.recurrenceUntilBeforeStart'),
        });
      }
    });

type AppointmentFormValues = z.infer<ReturnType<typeof buildAppointmentSchema>>;

const buildDefaultValues = (
  appointment: Appointment | null,
  initialRange: AppointmentFormModalProps['initialRange'],
): AppointmentFormValues => {
  if (appointment) {
    const recurrence = normalizeRecurrenceRule(appointment.recurrence);

    return {
      title: appointment.title,
      description: appointment.description,
      location: appointment.location,
      start: appointment.allDay ? toDateInputValue(appointment.start) : toDateTimeInputValue(appointment.start),
      end: appointment.allDay ? toDateInputValue(appointment.end) : toDateTimeInputValue(appointment.end),
      allDay: appointment.allDay,
      color: appointment.color,
      recurrenceFrequency: recurrence.frequency,
      recurrenceInterval: recurrence.interval,
      recurrenceUntil: recurrence.until ? toDateInputValue(recurrence.until) : '',
    };
  }

  const start = initialRange?.start ?? dayjs().startOf('day').hour(9);
  const end = initialRange?.end ?? start.add(1, 'hour');
  const allDay = initialRange?.allDay ?? false;

  return {
    title: '',
    description: '',
    location: '',
    start: allDay ? start.format('YYYY-MM-DD') : start.format('YYYY-MM-DDTHH:mm'),
    end: allDay ? end.format('YYYY-MM-DD') : end.format('YYYY-MM-DDTHH:mm'),
    allDay,
    color: defaultAppointmentColor,
    recurrenceFrequency: defaultRecurrenceRule.frequency,
    recurrenceInterval: defaultRecurrenceRule.interval,
    recurrenceUntil: '',
  };
};

const toPickerDate = (value: string): Dayjs | null => {
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed : null;
};

const formatPickerValue = (value: Dayjs, allDay: boolean): string => {
  return allDay ? value.format('YYYY-MM-DD') : value.format('YYYY-MM-DDTHH:mm');
};

const AppointmentFormModal = ({
  open,
  appointment,
  initialRange,
  onCancel,
  onSubmit,
  onDelete,
}: AppointmentFormModalProps) => {
  const { t } = useTranslation();

  const schema = useMemo(() => buildAppointmentSchema(t), [t]);
  const colorOptions = useMemo(
    () =>
      appointmentColorPresets.map((preset) => ({
        value: preset.value,
        label: t(`form.colors.${preset.key}`),
      })),
    [t],
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    getValues,
    setValue,
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(schema),
    defaultValues: buildDefaultValues(appointment, initialRange),
  });

  useEffect(() => {
    if (open) {
      reset(buildDefaultValues(appointment, initialRange));
    }
  }, [appointment, initialRange, open, reset]);

  const allDay = useWatch({ control, name: 'allDay' }) ?? false;
  const recurrenceFrequency = useWatch({ control, name: 'recurrenceFrequency' }) ?? 'none';
  const hasRecurrence = recurrenceFrequency !== 'none';

  const handleAllDayToggle = (checked: boolean) => {
    const currentStart = dayjs(getValues('start'));
    const currentEnd = dayjs(getValues('end'));

    setValue('allDay', checked, { shouldDirty: true, shouldValidate: true });

    if (!currentStart.isValid() || !currentEnd.isValid()) {
      return;
    }

    setValue('start', checked ? currentStart.format('YYYY-MM-DD') : currentStart.format('YYYY-MM-DDTHH:mm'), {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue('end', checked ? currentEnd.format('YYYY-MM-DD') : currentEnd.format('YYYY-MM-DDTHH:mm'), {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const submitForm = (values: AppointmentFormValues) => {
    const payload: AppointmentDraft = {
      title: values.title.trim(),
      description: values.description.trim(),
      location: values.location.trim(),
      start: buildIsoFromInput(values.start, values.allDay, false),
      end: buildIsoFromInput(values.end, values.allDay, true),
      allDay: values.allDay,
      color: values.color,
      recurrence:
        values.recurrenceFrequency === 'none'
          ? { ...defaultRecurrenceRule }
          : {
              frequency: values.recurrenceFrequency as RecurrenceFrequency,
              interval: values.recurrenceInterval,
              until: values.recurrenceUntil
                ? dayjs(values.recurrenceUntil).endOf('day').toISOString()
                : null,
            },
    };

    onSubmit(payload, appointment?.id);
    reset(buildDefaultValues(null, null));
  };

  return (
    <Modal
      open={open}
      title={appointment ? t('form.titleEdit') : t('form.titleCreate')}
      onCancel={onCancel}
      destroyOnClose
      footer={[
        appointment ? (
          <Button key="delete" danger onClick={() => onDelete(appointment.id)}>
            {t('common.delete')}
          </Button>
        ) : null,
        <Button key="cancel" onClick={onCancel}>
          {t('common.cancel')}
        </Button>,
        <Button key="submit" type="primary" form="appointment-form" htmlType="submit">
          {appointment ? t('common.save') : t('common.create')}
        </Button>,
      ]}
    >
      <Form id="appointment-form" layout="vertical" onFinish={handleSubmit(submitForm)}>
        <Form.Item
          label={t('form.fields.title')}
          validateStatus={errors.title ? 'error' : ''}
          help={errors.title?.message}
        >
          <Controller
            name="title"
            control={control}
            render={({ field }) => <Input {...field} placeholder={t('form.placeholders.title')} />}
          />
        </Form.Item>

        <Form.Item
          label={t('form.fields.description')}
          validateStatus={errors.description ? 'error' : ''}
          help={errors.description?.message}
        >
          <Controller
            name="description"
            control={control}
            render={({ field }) => <Input.TextArea {...field} rows={3} placeholder={t('form.placeholders.description')} />}
          />
        </Form.Item>

        <Form.Item
          label={t('form.fields.location')}
          validateStatus={errors.location ? 'error' : ''}
          help={errors.location?.message}
        >
          <Controller
            name="location"
            control={control}
            render={({ field }) => <Input {...field} placeholder={t('form.placeholders.location')} />}
          />
        </Form.Item>

        <Form.Item label={t('form.fields.eventType')}>
          <Controller
            name="allDay"
            control={control}
            render={({ field }) => (
              <Space>
                <Switch checked={field.value} onChange={handleAllDayToggle} />
                <Typography.Text>{t('common.allDay')}</Typography.Text>
              </Space>
            )}
          />
        </Form.Item>

        <Form.Item
          label={t('form.fields.start')}
          validateStatus={errors.start ? 'error' : ''}
          help={errors.start?.message}
        >
          <Controller
            name="start"
            control={control}
            render={({ field }) => (
              <DatePicker
                style={datePickerStyle}
                value={toPickerDate(field.value)}
                format={allDay ? 'YYYY-MM-DD' : 'YYYY-MM-DD HH:mm'}
                showTime={allDay ? false : { format: 'HH:mm' }}
                onChange={(value) => field.onChange(value ? formatPickerValue(value, allDay) : '')}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label={t('form.fields.end')}
          validateStatus={errors.end ? 'error' : ''}
          help={errors.end?.message}
        >
          <Controller
            name="end"
            control={control}
            render={({ field }) => (
              <DatePicker
                style={datePickerStyle}
                value={toPickerDate(field.value)}
                format={allDay ? 'YYYY-MM-DD' : 'YYYY-MM-DD HH:mm'}
                showTime={allDay ? false : { format: 'HH:mm' }}
                onChange={(value) => field.onChange(value ? formatPickerValue(value, allDay) : '')}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label={t('form.fields.color')}
          validateStatus={errors.color ? 'error' : ''}
          help={errors.color?.message}
        >
          <Controller
            name="color"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={colorOptions.map((option) => ({
                  value: option.value,
                  label: (
                    <Space>
                      <Badge color={option.value} />
                      <Typography.Text>{option.label}</Typography.Text>
                    </Space>
                  ),
                }))}
              />
            )}
          />
        </Form.Item>

        <Form.Item label={t('form.fields.recurrence')}>
          <Controller
            name="recurrenceFrequency"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={[
                  { value: 'none', label: t('form.recurrence.none') },
                  { value: 'daily', label: t('form.recurrence.daily') },
                  { value: 'weekly', label: t('form.recurrence.weekly') },
                  { value: 'monthly', label: t('form.recurrence.monthly') },
                  { value: 'yearly', label: t('form.recurrence.yearly') },
                ]}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label={t('form.fields.repeatEvery')}
          validateStatus={errors.recurrenceInterval ? 'error' : ''}
          help={errors.recurrenceInterval?.message}
        >
          <Controller
            name="recurrenceInterval"
            control={control}
            render={({ field }) => (
              <InputNumber
                min={1}
                max={30}
                value={field.value}
                disabled={!hasRecurrence}
                onChange={(value) => field.onChange(value ?? 1)}
                addonAfter={t(`form.recurrence.${recurrenceFrequency}`)}
                style={datePickerStyle}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label={t('form.fields.until')}
          validateStatus={errors.recurrenceUntil ? 'error' : ''}
          help={errors.recurrenceUntil?.message}
        >
          <Controller
            name="recurrenceUntil"
            control={control}
            render={({ field }) => (
              <DatePicker
                allowClear
                disabled={!hasRecurrence}
                style={datePickerStyle}
                value={field.value ? toPickerDate(field.value) : null}
                format="YYYY-MM-DD"
                onChange={(value) => field.onChange(value ? value.format('YYYY-MM-DD') : '')}
              />
            )}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AppointmentFormModal;
