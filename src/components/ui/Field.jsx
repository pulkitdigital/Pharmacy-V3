export const control =
  'min-h-13 w-full rounded-2xl border-[1.5px] border-[#b9c6ea] bg-white px-4 py-2.5 text-ink placeholder:text-[#66708f]'

export function Field({ label, as: Tag = 'input', ...rest }) {
  return (
    <label className="grid gap-1.5 font-medium">
      {label}
      <Tag className={control} {...rest} />
    </label>
  )
}
