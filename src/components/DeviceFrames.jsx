// Device frames for product screenshots. Sizes are in % so they scale with the card.

export function LaptopFrame({ src, alt, width, height }) {
  return (
    <div className="relative w-full">
      <div className="mx-[6.5%] rounded-t-[16px] rounded-b-[4px] bg-[#15181A] px-[1.4%] pb-[2.2%] pt-[1.6%] shadow-[0_0_0_2px_#B9BEC1,0_30px_60px_rgba(30,24,12,0.34)] dark:shadow-[0_0_0_2px_#7D8488,0_30px_60px_rgba(0,0,0,0.5)]">
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block aspect-[16/10] h-auto w-full rounded-[4px] object-cover object-top" />
      </div>
      <div aria-hidden="true" className="relative h-3 rounded-b-[14px] rounded-t-[3px] bg-gradient-to-b from-[#E6E9EA] via-[#B4BABD] to-[#868D91] sm:h-4">
        <div className="absolute left-1/2 top-0 h-[40%] w-[15%] -translate-x-1/2 rounded-b-lg bg-[#9AA1A5]" />
      </div>
      <div aria-hidden="true" className="mx-[3%] h-4 -translate-y-1 rounded-[50%] bg-black/40 blur-[10px]" />
    </div>
  )
}

export function TabletFrame({ src, alt, width, height }) {
  return (
    <div className="relative w-full">
      <div className="rounded-[20px] bg-[#101314] p-[3%] shadow-[0_0_0_2px_#7F8789,0_26px_50px_rgba(0,0,0,0.45)] sm:rounded-[26px]">
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full rounded-lg" />
      </div>
      <div aria-hidden="true" className="mx-[5%] h-3.5 -translate-y-1 rounded-[50%] bg-black/60 blur-[9px]" />
    </div>
  )
}

function WindowLight({ className }) {
  return (
    <>
      <div className={`absolute -top-[20%] left-[14%] h-[140%] w-[20%] -skew-x-[24deg] blur-[16px] ${className}`} />
      <div className={`absolute -top-[20%] left-[42%] h-[140%] w-[20%] -skew-x-[24deg] blur-[16px] ${className}`} />
    </>
  )
}

// Light wall and wooden table.
export function StudioBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[#C9CFCB] dark:bg-[#2B3532]">
      <div className="absolute inset-x-0 bottom-0 h-[21%] bg-[#9C8468] dark:bg-[#4A3D30]" />
      <WindowLight className="bg-[#FFF8E4]/40 dark:bg-[#FFF8E4]/10" />
    </div>
  )
}

export function NightBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[#143F3E]">
      <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[#0C2E2D]" />
      <WindowLight className="bg-[#FAE2AA]/15" />
    </div>
  )
}
