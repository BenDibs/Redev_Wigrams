"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import { cn } from "./utils";

function BiggerModal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="bigger-modal" {...props} />;
}

function BiggerModalTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="bigger-modal-trigger" {...props} />;
}

function BiggerModalPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="bigger-modal-portal" {...props} />;
}

function BiggerModalClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="bigger-modal-close" {...props} />;
}

function BiggerModalOverlay(
  {
    className,
    ...props
  }: React.ComponentProps<typeof DialogPrimitive.Overlay>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      data-slot="bigger-modal-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className,
      )}
      {...props}
    />
  );
}
BiggerModalOverlay.displayName = "BiggerModalOverlay";

const BiggerModalOverlayForwarded = React.forwardRef(BiggerModalOverlay);

function BiggerModalContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <BiggerModalPortal>
      <BiggerModalOverlayForwarded />
      <DialogPrimitive.Content
        data-slot="bigger-modal-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-4rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-7xl",
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </BiggerModalPortal>
  );
}

function BiggerModalHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bigger-modal-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  );
}

function BiggerModalFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bigger-modal-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

function BiggerModalTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="bigger-modal-title"
      className={cn("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

function BiggerModalDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="bigger-modal-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  BiggerModal,
  BiggerModalClose,
  BiggerModalContent,
  BiggerModalDescription,
  BiggerModalFooter,
  BiggerModalHeader,
  BiggerModalOverlay,
  BiggerModalPortal,
  BiggerModalTitle,
  BiggerModalTrigger,
};
