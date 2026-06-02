export type CardField = {
    key: string;
    label: string;
    value: string;
    required?: boolean;
};

export type CardTemplate = {
    id: string;
    name: string;
    fields: CardField[];
};

export type CardInstance = {
    templateId: string;
    fields: Record<string, string>;
    createdAt: Date;
};
