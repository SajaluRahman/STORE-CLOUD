"use client";

import { create } from "zustand";
import { getRequest, postRequest } from "@/app/api";

export type FormType = {
  _id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  message: string;
  status: string;
  organization: string;
  createdAt: string;
  updatedAt: string;
};

export type FormInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;   // UI field
  message: string;
};

type FormState = {
  data: FormType[];
  loading: boolean;
  error: string | null;

  fetchForms: () => Promise<void>;
  submitForm: (body: FormInput) => Promise<void>;
};

export const useUserFormStore = create<FormState>((set) => ({
  data: [],
  loading: false,
  error: null,

  fetchForms: async () => {
    try {
      set({ loading: true, error: null });

      const res = await getRequest(
        `/userForm/getAllUserInputs?organization=Infar Technologies`
      );

      set({
        data: res.forms || [],
        loading: false,
      });
    } catch (err: any) {
      set({
        loading: false,
        error: err.message || "Failed to fetch forms",
      });
    }
  },

  submitForm: async (body) => {
    try {
      set({ loading: true, error: null });

      const res = await postRequest({
        url: "/userForm/submit",
        data: {
          firstName: body.firstName,
          lastName: body.lastName,
          email: body.email,
          phoneNumber: body.phone,   // correct mapping
          message: body.message,
          organization: "Infar Technologies",
        },
      });

      set((state) => ({
        data: [res.form, ...state.data],
        loading: false,
      }));

    } catch (err: any) {
      set({
        loading: false,
        error: err.message || "Failed to submit form",
      });
    }
  },
}));
