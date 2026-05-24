export type ServiceSub = {
    id: number;
    title: string;
    cost?: number;
};

export type Service = {
    id: number;
    title: string;
    directionSlug: string;
    subs: ServiceSub[];
};
