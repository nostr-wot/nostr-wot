import { LogoIcon } from "@/components/icons";

/** Reserve a place for the shared network to gather around the brand. */
export function NetworkHub({ className = "" }: { className?: string }) {
  return (
    <div data-network="hub" aria-hidden="true" className={`mx-auto grid aspect-[1.65] w-full max-w-lg place-items-center ${className}`}>
      <div className="grid aspect-square w-[17%] place-items-center rounded-full bg-white text-primary shadow-[0_8px_32px_#4f46e529] ring-1 ring-indigo-100 dark:bg-gray-900 dark:text-indigo-300 dark:ring-indigo-800">
        <LogoIcon className="size-3/4" />
      </div>
    </div>
  );
}
