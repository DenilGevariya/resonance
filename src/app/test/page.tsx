import {prisma} from "@/lib/db";

export default async function TestPage(){
    const voices= await prisma.voice.findMany();

    return(
        <div className="p-8">
               <h1>
                    voices {voices.length}
                </h1> 
                <ul className="space-y-2">
                    {voices.map((voice)=>(
                        <li key={voice.id}>
                             {voice.name} - {voice.variant}   
                        </li>
                    ))}
                </ul>
        </div>
    )
}