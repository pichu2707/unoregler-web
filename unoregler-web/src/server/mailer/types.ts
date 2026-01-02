export type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export type Mailer = {
  sendContact(payload: ContactPayload): Promise<void>;
};
