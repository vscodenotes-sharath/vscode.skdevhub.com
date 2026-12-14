"use client";
import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;
export const TooltipContent = React.forwardRef<React.ElementRef<typeof TooltipPrimitive.Content>, React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>>(({ children, ...props }, ref) => <TooltipPrimitive.Portal><TooltipPrimitive.Content className="tooltip-content" side="right" sideOffset={8} ref={ref} {...props}>{children}</TooltipPrimitive.Content></TooltipPrimitive.Portal>);
TooltipContent.displayName = "TooltipContent";
