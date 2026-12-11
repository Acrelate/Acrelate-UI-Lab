import { useLayoutEffect } from "react";
import { settlePage } from "../lib/navigation";

/** 每个页面（含按项目重建的页面）挂载时调用一次。 */
export function usePageReady() {
  useLayoutEffect(() => {
    settlePage();
  }, []);
}
