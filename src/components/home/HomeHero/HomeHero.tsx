import { Icon } from "../../index";
import mahzonk from "../../../assets/mahzonk.jpg";

export function HomeHero({ addRecord }: { addRecord: () => void }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)_29%] items-center gap-4 border-b border-line py-8 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:gap-8 md:py-12">
      <div className="contents sm:block">
        <h1 className="col-span-full font-hero text-[45px] leading-[1.22] font-[750] tracking-[-2px] max-[1050px]:text-[39px] max-[850px]:text-[35px] max-[700px]:text-[33px] max-[430px]:text-[31px] max-[430px]:tracking-[-1.3px] max-[360px]:text-[28px] min-[1400px]:text-[49px]">
          Some hands happen
          <br />
          once in a <span className="text-accent">lifetime.</span>
        </h1>
        <p className="col-start-1 max-w-[36ch] text-sm leading-relaxed text-secondary sm:mt-4 sm:text-base">
          A place to record your beautiful hands
          <br className="max-sm:hidden" /> Collect your yakuman. Celebrate them together.
        </p>
        <button className="button button-primary col-start-1 justify-self-start sm:mt-6" onClick={addRecord}>
          <Icon name="plus" /> Record a yakuman
        </button>
      </div>
      <img
        src={mahzonk}
        alt="The Yakuman Soul mascot holding a mahjong tile"
        width={225}
        height={225}
        fetchPriority="high"
        className="col-start-2 row-span-2 row-start-2 block aspect-square h-auto w-full max-w-[225px] justify-self-center rounded-2xl sm:row-span-1 sm:row-start-1 sm:rounded-3xl"
      />
    </section>
  );
}
