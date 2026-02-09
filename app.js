function getStudentInfo(){

    let name=prompt("Enter your namr:");
    let age=prompt("Enter your age:");
    let course=prompt("Enter your course");

    age=Number(age);


    console.log(".......Student.....");
    console.log("Name:",name);
    console.log("Age:",age);
    console.log("Course:",course);
    console.log("Data Type of Age:",typeof age);

    alert(
        "Student Info :\n" + 
        "Name:" +name +"\n" +
        "Age:" + age +"\n"+
        "Course:" + course
    );
    
    
    
    
    
}