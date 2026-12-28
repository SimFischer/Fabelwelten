// Behavior adapted to the user's projekt-vn story model: dialogue, choices, explicit jumps, endings.
export function initialState(project) {return {slideId:project.slides[0]?.id||'',line:0,choice:false,ended:!project.slides.length,history:[]};}
export function advance(project,state,choiceIndex=null) {
  if(state.ended)return state;
  const slide=project.slides.find(s=>s.id===state.slideId);
  if(!slide)return {...state,ended:true};
  const choices=slide.choices?.length?slide.choices:null;
  const ready=state.choice||slide.dialogueLines.length===0;
  if(choiceIndex!=null) {
    if(!choices||!ready||!choices[choiceIndex])return state;
    return go(choices[choiceIndex].targetSlideId);
  }
  if(state.choice)return state;
  if(state.line<slide.dialogueLines.length-1)return {...state,line:state.line+1};
  if(choices)return {...state,choice:true};
  if(slide.isEnding)return {...state,ended:true};
  return go(slide.nextSlideId||project.slides[project.slides.indexOf(slide)+1]?.id);
  function go(id){return id&&project.slides.some(s=>s.id===id)?{slideId:id,line:0,choice:false,ended:false,history:[...state.history,{...state,history:[]}]}:{...state,ended:true};}
}
