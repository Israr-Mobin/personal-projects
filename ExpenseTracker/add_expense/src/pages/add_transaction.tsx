import React, { useState } from "react";
import { 
  ArrowLeft, 
  Check, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Wallet, 
  Calendar, 
  Clock, 
  FileText, 
  Tag, 
  Camera,
  FolderOpen
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

type TransactionType = "income" | "expense";

export default function AddTransaction() {
  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("0");
  const [category, setCategory] = useState("Others");
  const [date, setDate] = useState("Today");
  
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between p-4 pt-6">
        <Button variant="ghost" size="icon" className="text-foreground hover:bg-accent/50">
          <ArrowLeft className="w-6 h-6" />
        </Button>
        
        <div className="flex items-center gap-2 bg-secondary/30 px-3 py-1.5 rounded-full cursor-pointer hover:bg-secondary/50 transition-colors">
          <div className="bg-yellow-400/90 p-1 rounded flex items-center justify-center">
            <Wallet className="w-3 h-3 text-black fill-black" />
          </div>
          <span className="font-medium text-sm">Personal</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </div>

        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-accent/50">
          <Check className="w-6 h-6" />
        </Button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col px-4 pb-6">
        
        {/* Type Switcher */}
        <div className="bg-secondary/50 p-1 rounded-full flex relative mt-2">
          <div 
            className={cn(
              "absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full transition-all duration-300 ease-out",
              type === "income" ? "left-1 bg-background" : "left-[calc(50%+2px)] bg-expense"
            )} 
          />
          <button 
            onClick={() => setType("income")}
            className={cn(
              "flex-1 py-2 text-sm font-medium z-10 text-center transition-colors",
              type === "income" ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Income
          </button>
          <button 
            onClick={() => setType("expense")}
            className={cn(
              "flex-1 py-2 text-sm font-medium z-10 text-center transition-colors",
              type === "expense" ? "text-black" : "text-muted-foreground"
            )}
          >
            Expense
          </button>
        </div>

        {/* Amount Display */}
        <div className="flex justify-end items-center py-12">
          <span className={cn(
            "text-5xl font-medium",
            type === "expense" ? "text-expense" : "text-green-500"
          )}>
            €{amount}
          </span>
        </div>

        {/* Form Items */}
        <div className="space-y-0">
          {/* Category */}
          <div className="flex items-center gap-4 py-4 border-b border-border/40 cursor-pointer active:bg-accent/10 transition-colors -mx-4 px-4">
            <div className="w-8 flex justify-center">
              <div className="bg-yellow-400 p-1.5 rounded-md">
                 <FolderOpen className="w-5 h-5 text-black fill-black/20" />
              </div>
            </div>
            <span className="flex-1 text-base">Others</span>
          </div>

          {/* Date */}
          <div className="flex items-center gap-4 py-4 border-b border-border/40 cursor-pointer active:bg-accent/10 transition-colors -mx-4 px-4 group">
            <div className="w-8 flex justify-center">
              <Calendar className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
            </div>
            <span className="flex-1 text-base">Today</span>
            <div className="flex items-center gap-4 text-muted-foreground">
              <ChevronLeft className="w-5 h-5 hover:text-foreground" />
              <ChevronRight className="w-5 h-5 hover:text-foreground" />
            </div>
          </div>

          {/* Repeat */}
          <div className="flex items-center gap-4 py-4 border-b border-border/40 cursor-pointer active:bg-accent/10 transition-colors -mx-4 px-4 group">
            <div className="w-8 flex justify-center">
              <Clock className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
            </div>
            <span className="flex-1 text-base">Repeat</span>
            <span className="text-muted-foreground text-sm font-medium">Never</span>
          </div>

          {/* Remark */}
          <div className="flex items-center gap-4 py-4 border-b border-border/40 cursor-pointer active:bg-accent/10 transition-colors -mx-4 px-4 group">
            <div className="w-8 flex justify-center relative">
              <FileText className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
              <div className="absolute -bottom-1 -right-1 bg-background rounded-full">
                <div className="w-3 h-3 flex items-center justify-center border border-muted-foreground rounded-full text-[8px] leading-none text-muted-foreground">+</div>
              </div>
            </div>
            <input 
              type="text" 
              placeholder="Remark" 
              className="flex-1 bg-transparent border-none outline-none text-base placeholder:text-muted-foreground/70"
            />
          </div>

          {/* Add Label */}
          <div className="flex items-center gap-4 py-4 border-b border-border/40 cursor-pointer active:bg-accent/10 transition-colors -mx-4 px-4 group">
             <div className="w-8 flex justify-center relative">
              <Tag className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
               <div className="absolute -bottom-1 -right-1 bg-background rounded-full">
                <div className="w-3 h-3 flex items-center justify-center border border-muted-foreground rounded-full text-[8px] leading-none text-muted-foreground">+</div>
              </div>
            </div>
            <span className="flex-1 text-base">Add Label</span>
          </div>

          {/* Add Photo */}
          <div className="flex items-center gap-4 py-4 border-b border-border/40 cursor-pointer active:bg-accent/10 transition-colors -mx-4 px-4 group">
             <div className="w-8 flex justify-center relative">
              <Camera className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
               <div className="absolute -bottom-1 -right-1 bg-background rounded-full">
                <div className="w-3 h-3 flex items-center justify-center border border-muted-foreground rounded-full text-[8px] leading-none text-muted-foreground">+</div>
              </div>
            </div>
            <span className="flex-1 text-base">Add Photo</span>
          </div>
        </div>

      </main>

      {/* Footer / Save Button */}
      <footer className="p-4 pb-8">
        <Button 
          className="w-full rounded-full h-14 text-lg font-medium bg-secondary hover:bg-secondary/80 text-secondary-foreground"
        >
          Save
        </Button>
      </footer>
      
      {/* Numeric Keypad Overlay (Mockup only - usually hidden until amount is clicked) */}
      {/* Keeping it clean as per screenshot, but assuming user clicks amount to edit */}
    </div>
  );
}
