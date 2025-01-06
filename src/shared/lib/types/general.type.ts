import { BlocksContent } from "@strapi/blocks-react-renderer";

export interface IFaq {
    id: number;
    anchor?: string;
    question: string;
    answer: BlocksContent;
}

export interface IGeneral {
    id: number;
    faq: IFaq[];
    updatedAt: string;
    createdAt: string;
}

export interface IStore {
    id: number;
    name: string;
    description: string;
    phoneNumber: string;
    locX: number;
    locY: number;
}