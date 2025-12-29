import React, { useState } from 'react'

export function  UseToggle(initial=false) {
    const [value,setvalue]=useState(initial);
    const toggle=()=>setvalue((v)=>!v);
    return[value,toggle,setvalue];
  
}

