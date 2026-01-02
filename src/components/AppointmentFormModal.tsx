import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Form, Input, Modal, Select, Space, Switch } from 'antd';
import type { Dayjs } from 'dayjs';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import type { Appointment, AppointmentDraft } from '../features/appointments/types';
import {
  buildIsoFromInput,
  toDateInputValue,
  toDateTimeInputValue,
} from '../lib/date';
import dayjs from '../lib/date';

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

const colorOptions = [
  { value: '#2b7fff', label: 'Blu Teams' },
  { value: '#00a78e', label: 'Verde' },
  { value: '#f59f00', label: 'Ambra' },
  { value: '#e34f4f', label: 'Rosso' },
  { value: '#9055f5', label: 'Viola' },
];

const appointmentSchema = z
  .object({
    title: z.string().trim().min(2, 'Inserisci almeno 2 caratteri').max(90, 'Massimo 90 caratteri'),
    description: z.string().trim().max(600, 'Massimo 600 caratteri'),
    location: z.string().trim().max(120, 'Massimo 120 caratteri'),
    start: z.string().min(1, 'Inserisci la data di inizio'),
    end: z.string().min(1, 'Inserisci la data di fine'),
    allDay: z.boolean(),
    color: z.string().min(1, 'Seleziona un colore'),
  })
  .superRefine((values, ctx) => {
    const start = dayjs(values.start);
    const end = dayjs(values.end);

    if (!start.isValid()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['start'],
        message: 'Data inizio non valida',
      });
    }

    if (!end.isValid()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['end'],
        message: 'Data fine non valida',
      });
    }

    if (start.isValid() && end.isValid() && !end.isAfter(start)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['end'],
        message: 'La fine deve essere successiva all\'inizio',
      });
    }
  });

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const buildDefaultValues = (
  appointment: Appointment | null,
  initialRange: AppointmentFormModalProps['initialRange'],
): AppointmentFormValues => {
  if (appointment) {
    return {
      title: appointment.title,
      description: appointment.description,
      location: appointment.location,
      start: appointment.allDay
        ? toDateInputValue(appointment.start)
        : toDateTimeInputValue(appointment.start),
      end: appointment.allDay ? toDateInputValue(appointment.end) : toDateTimeInputValue(appointment.end),
      allDay: appointment.allDay,
      color: appointment.color,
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
    color: '#2b7fff',
  };
};

const AppointmentFormModal = ({
  open,
  appointment,
  initialRange,
  onCancel,
  onSubmit,
  onDelete,
}: AppointmentFormModalProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    getValues,
    setValue,
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: buildDefaultValues(appointment, initialRange),
  });

  const allDay = useWatch({ control, name: 'allDay' }) ?? false;

  const handleAllDayToggle = (checked: boolean) => {
    const currentStart = dayjs(getValues('start'));
    const currentEnd = dayjs(getValues('end'));

    setValue('allDay', checked);

    if (!currentStart.isValid() || !currentEnd.isValid()) {
      return;
    }

    setValue('start', checked ? currentStart.format('YYYY-MM-DD') : currentStart.format('YYYY-MM-DDTHH:mm'));
    setValue('end', checked ? currentEnd.format('YYYY-MM-DD') : currentEnd.format('YYYY-MM-DDTHH:mm'));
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
    };

    onSubmit(payload, appointment?.id);
    reset(buildDefaultValues(null, null));
  };

  return (
    <Modal
      open={open}
      title={appointment ? 'Modifica impegno' : 'Nuovo impegno'}
      onCancel={onCancel}
      destroyOnClose
      cancelText="Annulla"
      okText={appointment ? 'Salva' : 'Crea'}
      okButtonProps={{ form: 'appointment-form', htmlType: 'submit' }}
      footer={[
        appointment ? (
          <Button key="delete" danger onClick={() => onDelete(appointment.id)}>
            Elimina
          </Button>
        ) : null,
        <Button key="cancel" onClick={onCancel}>
          Annulla
        </Button>,
        <Button key="submit" type="primary" form="appointment-form" htmlType="submit">
          {appointment ? 'Salva' : 'Crea'}
        </Button>,
      ]}
    >
      <Form id="appointment-form" layout="vertical" onFinish={handleSubmit(submitForm)}>
        <Form.Item label="Titolo" validateStatus={errors.title ? 'error' : ''} help={errors.title?.message}>
          <Controller
            name="title"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Es. Kickoff progetto" />}
          />
        </Form.Item>

        <Form.Item label="Descrizione" validateStatus={errors.description ? 'error' : ''} help={errors.description?.message}>
          <Controller
            name="description"
            control={control}
            render={({ field }) => <Input.TextArea {...field} rows={3} placeholder="Dettagli utili" />}
          />
        </Form.Item>

        <Form.Item label="Luogo" validateStatus={errors.location ? 'error' : ''} help={errors.location?.message}>
          <Controller
            name="location"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Teams / Sala riunioni" />}
          />
        </Form.Item>

        <Form.Item label="Tipo evento">
          <Controller
            name="allDay"
            control={control}
            render={({ field }) => (
              <Space>
                <Switch checked={field.value} onChange={handleAllDayToggle} />
                <span>Tutto il giorno</span>
              </Space>
            )}
          />
        </Form.Item>

        <Form.Item label="Inizio" validateStatus={errors.start ? 'error' : ''} help={errors.start?.message}>
          <Controller
            name="start"
            control={control}
            render={({ field }) => (
              <Input {...field} type={allDay ? 'date' : 'datetime-local'} value={field.value ?? ''} />
            )}
          />
        </Form.Item>

        <Form.Item label="Fine" validateStatus={errors.end ? 'error' : ''} help={errors.end?.message}>
          <Controller
            name="end"
            control={control}
            render={({ field }) => (
              <Input {...field} type={allDay ? 'date' : 'datetime-local'} value={field.value ?? ''} />
            )}
          />
        </Form.Item>

        <Form.Item label="Colore" validateStatus={errors.color ? 'error' : ''} help={errors.color?.message}>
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
                      <span className="color-dot" style={{ backgroundColor: option.value }} />
                      {option.label}
                    </Space>
                  ),
                }))}
              />
            )}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AppointmentFormModal;
