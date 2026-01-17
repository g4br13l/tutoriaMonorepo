import Image from 'next/image'



type LogoPropsT = {
  full?: boolean
}

export function Logo({ full = false }: LogoPropsT) {

  return (
    <div className="f-row-left-center gap-2">
      {full
        ? (
            <Image
              src="/logo/logo-horizon-green-bg-dark.png"
              alt="logo"
              width={310}
              height={39}
              className="w-fit max-h-8 object-contain"
            />
          )
        : (
            <Image
              src="/logo/symbol-green-small.png"
              alt="logo"
              width={200}
              height={76}
              className="w-fit max-w-8 max-h-7 object-contain"
            />
          )}
    </div>

  )
}
