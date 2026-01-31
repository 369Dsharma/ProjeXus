import { projectSchema } from "@/lib/schema";
import { ProjectStatus, type MemberProps } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import {CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "../ui/calendar";
import { Checkbox } from "../ui/checkbox";
import { useCreateProject } from "@/Hooks/use-project";
import { toast } from "sonner";

interface CreateProjectDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  workspaceId: string;
  workspaceMembers: MemberProps[];
}

export type CreateProjectFormData = z.infer<typeof projectSchema>;

export const CreateProjectDialog = ({
    isOpen,
    onOpenChange,
    workspaceId,
    workspaceMembers,
}: CreateProjectDialogProps)=>{
    const form = useForm<CreateProjectFormData>({
        resolver : zodResolver(projectSchema),
        defaultValues:{
            title: "",
            description: "",
            status : ProjectStatus.PLANNING,
            startDate : "",
            dueDate : "",
            members : [],
            tags: undefined,
        },
    });

    const {mutate, isPending} = useCreateProject();

    const onSubmit = (values: CreateProjectFormData) =>{
        // Handle project creation logic here
        if(!workspaceId){
            return;
        }

        mutate({
            projectData: values,
            workspaceId,
        },
        {
            onSuccess: () => {
                toast.success("Project created successfully!");
                // Reset form and close dialog
                form.reset();
                onOpenChange(false);
            },
            onError: (error:any) => {
                const errorMessage = error.response.data.message;
                toast.error("Failed to create project: " + errorMessage);
                console.log(error);
            },
        },
    
    );
    };
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[540px]">
                <DialogHeader>
                    <DialogTitle>Create Project</DialogTitle>
                    <DialogDescription className="text-gray-800">
                        Create a new project in your workspace.
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6"> 
                        {/* Project title */}
                        <FormField

                            control={form.control}
                            name="title"
                            render={({field})=>(
                                <FormItem>
                                    <FormLabel>Project Title</FormLabel>
                                    <FormControl>
                                        <input
                                            {...field}
                                            type="text"
                                            placeholder="Enter project title"
                                           
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Project Description */}

                         <FormField

                            control={form.control}
                            name="description"
                            render={({field})=>(
                                <FormItem>
                                    <FormLabel>Project Description</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            {...field}
                                            placeholder="Enter project description"
                                            rows={3}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Project Status */}

                        <FormField

                            control={form.control}
                            name="status"
                            render={({field})=>(
                                <FormItem>
                                    <FormLabel>Project Status</FormLabel>
                                    <FormControl>
                                        <Select value={field.value} onValueChange={field.onChange}>
                                           <SelectTrigger className="w-full">
                                              <SelectValue placeholder="Select Project Status" />
                                           </SelectTrigger>

                                           <SelectContent>
                                                {Object.values(ProjectStatus).map((status) => (
                                                    <SelectItem key={status} value={status}>
                                                        {status}
                                                    </SelectItem>
                                                ))}
                                           </SelectContent>
                                        </Select>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2  gap-4">

                            <FormField

                                control={form.control}
                                name="startDate"
                                render={({field})=>(
                                    <FormItem>
                                        <FormLabel>Start Date</FormLabel>
                                        <FormControl>
                                            <Popover modal={true}>
                                                <PopoverTrigger asChild >
                                                    <Button variant={"outline"} className={"w-full justify-start text-left font-normal" + (!field.value ? "text-muted-foreground" : "")} > 
                                                          {/* calendar icon */}
                                                        <CalendarIcon className="size-4 mr-2" />
                                                        {
                                                            field.value ? format(new Date(field.value) , "pppp") : (<span>Pick a Date</span>)
                                                        }
                                                    </Button>
                                                </PopoverTrigger>
                                                       
                                                <PopoverContent>
                                                         <Calendar 
                                                            mode="single"
                                                            selected={field.value ? new Date(field.value) : undefined}
                                                            onSelect={(date)=>{
                                                                field.onChange(date?.toISOString() || undefined);
                                                            }}
                                                        
                                                        />
                                                </PopoverContent>
                                            </Popover>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />


                            {/* due Date */}

                             <FormField

                                control={form.control}
                                name="dueDate"
                                render={({field})=>(
                                    <FormItem>
                                        <FormLabel>Due Date</FormLabel>
                                        <FormControl>
                                            <Popover modal={true}>
                                                <PopoverTrigger asChild >
                                                    <Button variant={"outline"} className={"w-full justify-start text-left font-normal" + (!field.value ? "text-muted-foreground" : "")} > 
                                                          {/* calendar icon */}
                                                        <CalendarIcon className="size-4 mr-2" />
                                                        {
                                                            field.value ? format(new Date(field.value) , "pppp") : (<span>Pick a Date</span>)
                                                        }
                                                    </Button>
                                                </PopoverTrigger>
                                                        
                                                <PopoverContent>
                                                        <Calendar 
                                                            mode="single"
                                                            selected={field.value ? new Date(field.value) : undefined}
                                                            onSelect={(date)=>{
                                                                field.onChange(date?.toISOString() || undefined);
                                                            }}
                                                        
                                                        />
                                                </PopoverContent>
                                            </Popover>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                        </div>

                        {/* Tags */}

                         <FormField

                            control={form.control}
                            name="tags"
                            render={({field})=>(
                                <FormItem>
                                    <FormLabel>Tags</FormLabel>
                                    <FormControl>
                                        <input
                                            {...field}
                                            type="text"
                                            placeholder="Tags separated by commas"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/*Members*/}

                             <FormField

                            control={form.control}
                            name="members"
                            render={({field})=>{
                                const selectedMembers = field.value || [];
                                return (
                                    <FormItem>
                                    <FormLabel>Members</FormLabel>
                                    <FormControl>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button variant={"outline"} className="w-full justify-start text-left font-normal min-h-11">
                                                    {
                                                        selectedMembers.length === 0 ? 
                                                            (<span className="text-muted-foreground">Select Memebers</span>) : 
                                                            selectedMembers.length <=2 ? (
                                                                selectedMembers.map((m)=>{
                                                                    const member = workspaceMembers.find(
                                                                        (wm) => wm.user._id === m.user
                                                                    );

                                                                    return `${member?.user.name} (${member?.role})`;
                                                                })
                                                            ) : (
                                                                `${selectedMembers.length} members selected`
                                                            )
                                                    }
                                                </Button>
                                            </PopoverTrigger>

                                           <PopoverContent
                                                    className="w-full max-w-60 overflow-y-auto"
                                                    align="start"
                                                    >
                                                    <div className="flex flex-col gap-2">
                                                        {workspaceMembers.map((member) => {
                                                        const selectedMember = selectedMembers.find(
                                                            (m) => m.user === member.user._id
                                                        );

                                                        return (
                                                            <div
                                                            key={member._id}
                                                            className="flex items-center gap-2 p-2 border rounded"
                                                            >
                                                            <Checkbox
                                                                checked={!!selectedMember}
                                                                onCheckedChange={(checked) => {
                                                                if (checked) {
                                                                    field.onChange([
                                                                    ...selectedMembers,
                                                                    {
                                                                        user: member.user._id,
                                                                        role: "contributor",
                                                                    },
                                                                    ]);
                                                                } else {
                                                                    field.onChange(
                                                                    selectedMembers.filter(
                                                                        (m) => m.user !== member.user._id
                                                                    )
                                                                    );
                                                                }
                                                                }}
                                                                id={`member-${member.user._id}`}
                                                            />
                                                            <span className="truncate flex-1">
                                                                {member.user.name}
                                                            </span>

                                                            {selectedMember && (
                                                                <Select
                                                                    value={selectedMember.role}
                                                                    onValueChange={(role) => {
                                                                        field.onChange(
                                                                        selectedMembers.map((m) =>
                                                                            m.user === member.user._id
                                                                            ? {
                                                                                ...m,
                                                                                role: role as
                                                                                    | "contributor"
                                                                                    | "manager"
                                                                                    | "viewer",
                                                                                }
                                                                            : m
                                                                        )
                                                                        );
                                                                    }}
                                                                >
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select Role" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectItem value="manager">
                                                                    Manager
                                                                    </SelectItem>
                                                                    <SelectItem value="contributor">
                                                                    Contributor
                                                                    </SelectItem>
                                                                    <SelectItem value="viewer">
                                                                    Viewer
                                                                    </SelectItem>
                                                                </SelectContent>
                                                                </Select>
                                                            )}
                                                            </div>
                                                        );
                                                        })}
                                                    </div>
                                            </PopoverContent>
                                        </Popover>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                );
                            }}
                        />

                        <DialogFooter>
                            <Button type="submit" disabled={isPending} >
                                {isPending ? "Creating..." : "Create Project"}
                            </Button>
                        </DialogFooter>

                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}