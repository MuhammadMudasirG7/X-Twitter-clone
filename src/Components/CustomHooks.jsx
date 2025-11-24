import { useState } from "react";

export function CustomHooks(i = 0) {
    const [count,setcount] = useState(i)

    const increment = () => setcount(count +1);
    const drecrement = () => setcount(count -1);
    const Reset =(() => setcount(i));


    return [count,increment,drecrement,Reset]
}
