import * as Select from "@radix-ui/react-select";
import { ChevronDown } from "lucide-react";
import { textInput } from "../../utils/formUtils";

export default function SelectBox({ value, onChange, options, placeholder, error }) {
  return (
    <div>
      <Select.Root value={value} onValueChange={onChange}>
        <Select.Trigger
          className={textInput(error) + " flex items-center justify-between"}
        >
          <Select.Value placeholder={placeholder} />
          <ChevronDown size={16} />
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="z-[120] overflow-hidden rounded-xl border border-zinc-700 bg-zinc-950 text-white shadow-xl">
            <Select.Viewport>
              {options.map((o) => (
                <Select.Item
                  key={o}
                  value={o}
                  className="cursor-pointer px-4 py-3 outline-none hover:bg-yellow-300 hover:text-black"
                >
                  <Select.ItemText>{o}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
