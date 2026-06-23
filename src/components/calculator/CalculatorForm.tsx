import { useState, type FormEvent } from 'react';
import { REGIONS } from '@/lib/data/regions';
import type { RegionCode } from '@/lib/data/types';
import type { CalculatorInput } from '@/lib/engine/types';
import { DEFAULT_INPUT, encodeInputString, LIMITS } from '@/lib/url';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';
import { Select } from '../ui/Select';

interface FormErrors {
  grossAnnual?: string;
  monthlySavings?: string;
  children?: string;
}

function validate(input: CalculatorInput): FormErrors {
  const errors: FormErrors = {};
  if (
    input.grossAnnual < LIMITS.grossMin ||
    input.grossAnnual > LIMITS.grossMax
  ) {
    errors.grossAnnual = `Introduce un bruto entre ${formatNum(LIMITS.grossMin)} y ${formatNum(LIMITS.grossMax)} €`;
  }
  if (
    input.monthlySavings < LIMITS.savingsMin ||
    input.monthlySavings > LIMITS.savingsMax
  ) {
    errors.monthlySavings = `Introduce un ahorro entre 0 y ${formatNum(LIMITS.savingsMax)} €`;
  }
  if (
    input.children < LIMITS.childrenMin ||
    input.children > LIMITS.childrenMax
  ) {
    errors.children = `Número de hijos entre ${LIMITS.childrenMin} y ${LIMITS.childrenMax}`;
  }
  return errors;
}

function formatNum(n: number): string {
  return new Intl.NumberFormat('es-ES').format(n);
}

export function CalculatorForm() {
  const [input, setInput] = useState<CalculatorInput>(DEFAULT_INPUT);
  const [errors, setErrors] = useState<FormErrors>({});

  function update<K extends keyof CalculatorInput>(
    key: K,
    value: CalculatorInput[K],
  ) {
    setInput((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(input);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    window.location.href = `/resultado?${encodeInputString(input)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      <fieldset className="space-y-2">
        <Label htmlFor="gross" required>
          Salario bruto anual (€)
        </Label>
        <Input
          id="gross"
          type="number"
          min={LIMITS.grossMin}
          max={LIMITS.grossMax}
          step={100}
          value={input.grossAnnual}
          onChange={(e) =>
            update('grossAnnual', Number(e.target.value) || 0)
          }
          error={errors.grossAnnual}
          required
        />
        <p className="text-sm text-muted">
          Lo que figura en tu contrato, antes de retenciones.
        </p>
      </fieldset>

      <fieldset className="space-y-2">
        <Label htmlFor="region" required>
          Comunidad autónoma de residencia
        </Label>
        <Select
          id="region"
          value={input.region}
          onChange={(e) => update('region', e.target.value as RegionCode)}
        >
          {REGIONS.map((r) => (
            <option key={r.code} value={r.code}>
              {r.label}
              {r.isForal ? ' (foral — estimación)' : ''}
            </option>
          ))}
        </Select>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="mb-2 text-sm font-medium text-foreground">
          Situación familiar
        </legend>
        <div className="space-y-2">
          <Label htmlFor="children">Número de hijos a cargo</Label>
          <Input
            id="children"
            type="number"
            min={0}
            max={10}
            value={input.children}
            onChange={(e) => update('children', Number(e.target.value) || 0)}
            error={errors.children}
          />
        </div>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={input.jointReturn}
            onChange={(e) => update('jointReturn', e.target.checked)}
            className="size-4 rounded border-border accent-accent"
          />
          <span className="text-sm text-foreground">
            Declaración conjunta con cónyuge
          </span>
        </label>
      </fieldset>

      <fieldset className="space-y-2">
        <Label htmlFor="savings" required>
          Ahorro mensual aproximado (€)
        </Label>
        <Input
          id="savings"
          type="number"
          min={0}
          max={LIMITS.savingsMax}
          step={50}
          value={input.monthlySavings}
          onChange={(e) =>
            update('monthlySavings', Number(e.target.value) || 0)
          }
          error={errors.monthlySavings}
          required
        />
        <p className="text-sm text-muted">
          Lo que no gastas ni inviertes cada mes. Estimamos tu consumo como
          neto − ahorro.
        </p>
      </fieldset>

      <Button type="submit" className="w-full sm:w-auto">
        Ver resultado
      </Button>
    </form>
  );
}
