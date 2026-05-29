export type EmailMode = "text" | "html";

export type EmailRecipient = { name?: string; email: string };

export type EmailMessage = {
    to: string;
    subject: string;
    body: string;
    bodyHtml?: string;
    mode: EmailMode;
    attachments?: string[];
};

export type EmailAttachment = {
    filename: string;
    content: string;
    contentType: string;
};
