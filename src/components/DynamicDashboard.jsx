


function DynamicDashboard(){
    let userName = "Deepthi";
    let isPremium = true;
    let tasks = [
        {taskName : " Taskone", completed :true},
        {taskName : " Tasktwo", completed :false},
        {taskName : " Taskthree", completed :true},
    ]
    let completedtTasks = 0;
    let notCompleted = 0;
    tasks.map(task=>{
        if(task.completed){
            completedtTasks++;
        }else{
            notCompleted++
        }
    })
    let date = new Date().toLocaleDateString();
    const messagePremium = "Thank you forbeing a premium member!";
    const messageNotPremium = "Upgrade to premium to enjoy exclusive features!"
   
    const taskList =
    (<ul>{tasks.map((task,index)=>{
       return( 
        <li key={index} style = {{color : task.completed? "green":"red"}}>
        {task.completed?"✅":"❌"}{task.taskName}
        </li>
       );
    })}
    </ul>)
   
     const greeting = <div>
     <h4 style={{color:"brown"}}>{date}</h4>
     <h1 style={{color:"navy",fontFamily:"cursive"}}>Hello {userName}, 
     <br></br>
     {isPremium?messagePremium:messageNotPremium} </h1> 
     {taskList}
      <p style={{color:"brown"}}>Total tasks  = {tasks.length}</p>
      <p style={{color:"green"}}> Completed = {completedtTasks}</p>
      <p style={{color:"red"}}>To be completed  = {notCompleted}</p>
     </div>;
    return greeting;
}

export default DynamicDashboard;