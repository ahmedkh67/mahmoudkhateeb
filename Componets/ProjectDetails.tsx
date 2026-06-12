{/* import React from 'react'
import { Projects } from '@/Constants/base'

  type Props = {
  params: Promise<{
    title: string;
  }>;
};

    export default async function ProjectDetails({params}: Props) {
  const { title } = await params;


  const project = Projects.find(
    p => p.title == String(title)
  );

  if (!project) return <h1>Project not found</h1>;

  return (
    <>
      <h1>{project.title}</h1>
      <p>{project.dis}</p>
    </>
  );
}
*/ }
