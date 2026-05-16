import { DOMAIN } from "@/shared/config";
import { chuvstva, davay, luchik, neUmirayu, on } from "./poem.server";

type Mar = {
    registers: bigint[];
    run: (commands: bigint[]) => void;
    parseRegistersToString: () => string;
};

export const createMar = (): Mar => {
    const match = process.env.MAR_MATCH;

    if (!match) throw new Error("Error getting secret Mar Match");

    const targetLength = match.length;

    const registers = (() => {
        const byteArray = new TextEncoder().encode(DOMAIN.split(".")[0]);
        const bigIntArray = Array.from(byteArray, byte => BigInt(byte));

        if (bigIntArray.length < targetLength) {
            const zerosToAdd = targetLength - bigIntArray.length;
            const zeros = new Array(zerosToAdd)
                .fill(0)
                .map(value => BigInt(value));
            return zeros.concat(bigIntArray);
        } else if (bigIntArray.length > targetLength) {
            return bigIntArray.slice(0, targetLength);
        } else {
            return bigIntArray;
        }
    })();

    const mar: Mar = {
        registers,
        run(commands) {
            commands.forEach(command => {
                const bitIndex = command & BigInt(0b111);
                const registerIndex = Math.min(
                    Number(command >> BigInt(3)),
                    targetLength - 1
                );

                this.registers[registerIndex] =
                    this.registers[registerIndex] ^ (BigInt(1) << bitIndex);
            });
        },
        parseRegistersToString() {
            return new TextDecoder().decode(
                new Uint8Array(this.registers.map(Number))
            );
        },
    };

    return mar;
};

export const getTodayPoem = () => {
    const poems = [neUmirayu, chuvstva, davay, luchik, on];

    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const diff = Number(now) - Number(startOfYear);
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

    const index = dayOfYear % poems.length;
    return poems[index];
};

