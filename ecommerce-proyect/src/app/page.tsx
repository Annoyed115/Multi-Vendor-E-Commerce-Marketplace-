import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

export default function Home() {
 return (

<div className= "p-4">
  <div className="flex flex-col gap-y-4"> 
    <div>
      <Button variant="elevated">
        Soy un puto
      </Button>
    </div>    

    <div>
      <Input placeholder="Soy un input" />
    </div>
    <div>
      <Checkbox  />
    </div>

  </div>
</div>
  
 );
}
