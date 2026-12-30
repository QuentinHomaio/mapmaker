import Field from "@/components/ui/Field";
import ColorInput from "@/components/ui/ColorInput";
import { Button } from "@/components/ui/button";

interface OptionalColorFieldProps {
  label: string;
  value: string | undefined;
  fallback: string;
  fallbackLabel: string;
  onChange: (color: string | undefined) => void;
}

export default function OptionalColorField({ label, value, fallback, fallbackLabel, onChange }: OptionalColorFieldProps) {
  const enabled = !!value;
  return (
    <Field label={label}>
      <div className="flex gap-2 items-center">
        <Button
          type="button"
          variant={enabled ? "default" : "outline"}
          size="xs"
          onClick={() => onChange(enabled ? undefined : fallback)}
        >
          {enabled ? "Custom color" : fallbackLabel}
        </Button>
        {enabled && (
          <div className="flex-1">
            <ColorInput value={value} onChange={(e) => onChange(e.target.value)} />
          </div>
        )}
      </div>
    </Field>
  );
}
