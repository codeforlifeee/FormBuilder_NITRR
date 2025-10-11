import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import React from "react";
import FormList from "./_components/FormList";
import CreateForm from "./_components/CreateForm";
function DashBoard() {
    return (
        <div className="p-10">
            <h2 className="font-bold text-3xl flex items-center justify-between">
                Dashboard 
                <CreateForm/>

               
            </h2>
             <FormList/>



        </div>
    )
}

export default DashBoard

