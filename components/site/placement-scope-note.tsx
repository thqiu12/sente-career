import { COMPANY } from "@/lib/company";
import type { Dictionary } from "@/lib/i18n/dictionaries";

/** 现行许可是「国内」：国外届出完成前，说明职业介绍的对象。届出后整块消失。 */
export function PlacementScopeNote({ dict }: { dict: Dictionary }) {
  if (COMPANY.overseasPlacementFiled) return null;
  return (
    <p className="border-l-4 border-green bg-paper px-5 py-4 text-[14px] leading-[1.9]">
      {dict.common.placementScope}
    </p>
  );
}
