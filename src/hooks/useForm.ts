import { useForm as useTanStackForm } from '@tanstack/react-form'
import { zodValidator } from '@tanstack/zod-form-adapter'
import { ZodSchema } from 'zod'

export function useModuleForm<TFormData>(options: {
  defaultValues?: TFormData
  onSubmit: (values: TFormData) => void | Promise<void>
  validationSchema?: ZodSchema<TFormData>
}) {
  return useTanStackForm({
    defaultValues: options.defaultValues as any,
    onSubmit: async ({ value }) => {
      await options.onSubmit(value as TFormData)
    },
    validators: options.validationSchema
      ? {
          onChange: options.validationSchema,
        }
      : undefined,
  })
}

