import { DOMAIN } from "@/shared/config";

// Клиентская копия мини-процессора Mar (features/mar/model).
// Регистры — байты первого лейбла домена, дополненные/обрезанные до длины match.
// Опкод: младшие 3 бита — номер бита (0–7), старшие — индекс регистра; команда XOR-ит бит.

export const REGISTER_BITS = 8;

/** Стартовые регистры — ровно как на сервере: байты `DOMAIN.split(".")[0]`. */
export const initRegisters = (targetLength: number): number[] => {
    const bytes = Array.from(new TextEncoder().encode(DOMAIN.split(".")[0]));

    if (bytes.length < targetLength) {
        const zeros = new Array(targetLength - bytes.length).fill(0);
        return zeros.concat(bytes);
    }
    if (bytes.length > targetLength) {
        return bytes.slice(0, targetLength);
    }
    return bytes;
};

/** Опкод для переключения бита `bitIndex` в регистре `registerIndex`. */
export const toOpcode = (registerIndex: number, bitIndex: number): number =>
    (registerIndex << 3) | bitIndex;

/** Декодирование опкода — рег = op >> 3 (с клампом), бит = op & 0b111. */
export const decodeOpcode = (op: number, targetLength: number) => {
    const registerIndex = Math.min(op >> 3, targetLength - 1);
    const bitIndex = op & 0b111;
    return { registerIndex, bitIndex, cell: registerIndex * REGISTER_BITS + bitIndex };
};

/** Прогон программы опкодов поверх стартовых регистров — копия машинного run. */
export const runCommands = (
    registers: number[],
    commands: number[],
    targetLength: number
): number[] => {
    const regs = registers.slice();
    commands.forEach(op => {
        const { registerIndex, bitIndex } = decodeOpcode(op, targetLength);
        regs[registerIndex] = (regs[registerIndex] ^ (1 << bitIndex)) & 0xff;
    });
    return regs;
};

/** Печатаемый ASCII-символ байта; иначе — точка-заполнитель. */
export const byteToChar = (value: number): string => {
    const code = value & 0xff;
    return code >= 32 && code < 127 ? String.fromCharCode(code) : "·";
};

/** Бит установлен? */
export const isBitOn = (value: number, bitIndex: number): boolean =>
    ((value >> bitIndex) & 1) === 1;

/** Регистр совпал с целевым символом? */
export const isRegisterMatched = (
    value: number,
    target: string,
    index: number
): boolean => (value & 0xff) === target.charCodeAt(index);

/** Все регистры собрались в искомое слово? */
export const isSolved = (registers: number[], target: string): boolean =>
    registers.length === target.length &&
    registers.every((value, index) => isRegisterMatched(value, target, index));
