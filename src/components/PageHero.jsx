import { photo } from '../data/photos.js'

// Every page opens the same way: centred title, one action, three photos.
export default function PageHero({ title, lead, photos, large = false, children }) {
  const side = large ? 'h-[150px] sm:h-[24vw] sm:max-h-[300px]' : 'h-[130px] sm:h-[19vw] sm:max-h-[240px]'
  const middle = large ? 'h-[230px] sm:h-[33vw] sm:max-h-[410px]' : 'h-[200px] sm:h-[24vw] sm:max-h-[300px]'
  return (
    <section className="mx-auto w-[min(1180px,100%-2rem)] pt-9 text-center md:pt-17">
      <h1 className="mx-auto max-w-[17ch] text-[34px] md:text-[60px] md:leading-[1.08]">{title}</h1>
      <p className="mx-auto mt-3.5 max-w-[56ch] text-lg text-soft">{lead}</p>
      {children}
      {photos && (
        <div className={`mt-11 grid grid-cols-2 items-end gap-2.5 sm:gap-4 ${large ? 'sm:grid-cols-[1fr_1.9fr_1fr]' : 'sm:grid-cols-[1fr_1.5fr_1fr]'}`}>
          {photos.map((name, i) => (
            <img
              key={name}
              {...photo(name)}
              className={`w-full rounded-[20px] border border-line object-cover sm:rounded-[28px] ${i === 1 ? `order-first col-span-2 object-[60%_25%] sm:order-none sm:col-span-1 ${middle}` : `object-[50%_25%] ${side}`}`}
            />
          ))}
        </div>
      )}
    </section>
  )
}
