import * as React from "react";
import {cn} from "@/lib/utils";
type Props=React.ButtonHTMLAttributes<HTMLButtonElement>&{variant?:"default"|"gold"|"outline";size?:"default"|"sm"};
export function Button({className,variant="default",size="default",...props}:Props){return <button className={cn("btn",variant==="gold"&&"btn-gold",variant==="outline"&&"button-outline",size==="sm"&&"button-sm",className)} {...props}/>}
