import Image from "next/image";
import type { Category } from "./services";
export function Art({
  id,
  className,
}: {
  id: Category | "appointment";
  className?: string;
}) {
  return (
    <Image
      className={className}
      src={"/alliance/art/" + id + ".webp"}
      width={413}
      height={413}
      sizes="(max-width:760px) 110px, 280px"
      alt=""
    />
  );
}
