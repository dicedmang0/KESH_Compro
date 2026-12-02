import Image from "next/image";

export default function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="brand-mark">
        <Image src="/brand/kesh-logo-transparent.png" alt="" width={25} height={13} unoptimized />
      </span>
      <span>KESH Indonesia</span>
    </a>
  );
}
