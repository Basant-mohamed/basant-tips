import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface ContactInfo {
  full_name: string;
  email: string;
  phoneNumber: string;
  message: string;
}

interface ContactResponse {
  message: string;
}

export const contactApi = createApi({
  reducerPath: "contactApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000",
    

  }),
  endpoints: (builder) => ({
    sendContact: builder.mutation<ContactResponse, ContactInfo>({
      query: (contactInfo) => ({
        url: "/contact",
        method: "POST",
        body: contactInfo,
      }),
    }),
  }),
});

export const { useSendContactMutation } = contactApi;
