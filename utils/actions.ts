"use server";
import prisma from "./db";
import { auth } from "@clerk/nextjs/server";
import { JobType, CreateAndEditJobType, createAndEditJobSchema } from "./types";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import dayjs from "dayjs";

type GetAllJobsActionTypes = {
  search?: string;
  jobStatus?: string;
  page?: number;
  limit?: number;
};

async function authenticateAndRedirect(): Promise<string> {
  const { userId } = await auth();
  if (!userId) redirect("/");
  return userId;
}

export async function createJobAction({
  position,
  company,
  location,
  status,
  mode,
}: CreateAndEditJobType): Promise<JobType | null> {
  // await new Promise((resolve) => setTimeout(resolve, 3000))
  const userId = await authenticateAndRedirect();
  try {
    createAndEditJobSchema.parse({ position, company, location, status, mode });
    const job: JobType = await prisma.job.create({
      data: {
        position,
        company,
        location,
        status,
        mode,
        clerkId: userId,
      },
    });
    return job;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getAllJobsAction(){
    
}