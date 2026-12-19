import { COMPANY } from "@/lib/company";
import type { Dictionary } from "@/lib/i18n/dictionaries";

/**
 * 职业介绍说明：不向求职者收费（2026-11-30 用户确认），并在国外届出完成前说明对象范围
 * （现行许可是「国内」，届出后该句消失）。
 */
export function PlacementNote({ dict }: { dict: Dictionary }) {
  return (
    <div className="flex flex-col gap-1 border-l-4 border-green bg-paper px-5 py-4 text-[14px] leading-[1.9]">
      <p className="font-bold">{dict.common.placementFree}</p>
      {COMPANY.overseasPlacementFiled ? null : <p>{dict.common.placementScope}</p>}
    </div>
  );
}
