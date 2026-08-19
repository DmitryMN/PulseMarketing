"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { createLead } from "@/app/actions/lead-actions";
import { leadFormSchema, LeadFormData } from "@/lib/validators/lead";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError("");
    
    try {
      const result = await createLead(data);
      
      if (result.success) {
        setSubmitSuccess(true);
        reset();
      } else {
        setSubmitError(result.message);
      }
    } catch (error) {
      setSubmitError("Произошла ошибка. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24" id="contact">
      {/* ... остальной JSX без изменений ... */}
    </section>
  );
}