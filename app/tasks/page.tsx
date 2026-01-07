"use client";

import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/status-badge";
import { CURRENT_USER, Task, tasks } from "@/lib/mockData";

type Filter = "all" | "assignedToMe" | "assignedByMe";

export default function TasksPage() {
  return (
    <Suspense fallback={<div className="flex h-24 items-center justify-center text-sm text-muted-foreground">Loading tasks...</div>}>
      <TasksContent />
    </Suspense>
  );
}

function TasksContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const active = (searchParams.get("filter") as Filter) ?? "all";

  const filteredTasks = useMemo(() => applyFilter(tasks, active), [active]);

  const setFilter = (filter: Filter) => {
    const params = new URLSearchParams(searchParams.toString());
    if (filter === "all") {
      params.delete("filter");
    } else {
      params.set("filter", filter);
    }
    router.replace(`/tasks?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Task center</p>
          <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
        </div>
        <div className="flex gap-2">
          <Button variant={active === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>
            All
          </Button>
          <Button
            variant={active === "assignedToMe" ? "default" : "outline"}
            onClick={() => setFilter("assignedToMe")}
          >
            Assigned to Me
          </Button>
          <Button
            variant={active === "assignedByMe" ? "default" : "outline"}
            onClick={() => setFilter("assignedByMe")}
          >
            Created by Me
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.title}</TableCell>
                  <TableCell>{task.assignedTo}</TableCell>
                  <TableCell>{task.createdBy}</TableCell>
                  <TableCell>
                    <StatusBadge status={task.status} />
                  </TableCell>
                  <TableCell>{task.dueDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function applyFilter(list: Task[], filter: Filter) {
  if (filter === "assignedToMe")
    return list.filter((task) => task.status === "open" && task.assignedTo === CURRENT_USER);
  if (filter === "assignedByMe")
    return list.filter(
      (task) => task.status === "open" && task.createdBy === CURRENT_USER && task.assignedTo !== CURRENT_USER,
    );
  return list;
}


