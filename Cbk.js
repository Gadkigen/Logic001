function evaluateStudent(studentName, sub1, sub2, sub3, sub4, sub5) {
    let grade = '"A", "B", "C", "D", "E"';
    let Status = '"PASS", "FAIL"';

    if (sub1 >= 0 && sub1 <= 100 && sub2 >= 0 && sub2 <= 100 && sub3 >= 0 && sub3 <= 100 && sub4 >= 0 && sub4 <= 100 && sub5 >= 0 && sub5 <= 100) {

                if(studentName !== ""){

                    //calculate Totalmarks
                    let Totalmarks = (sub1 + sub2 + sub3 + sub4 + sub5);

                    //calculate Averagemarks
                    let Averagemarks = Totalmarks / 5;


                    //determine grade
                    if (Averagemarks < 50){
                        grade = "E";
                    }

                    else if (Averagemarks < 60){
                        grade = "D";
                    }

                    else if (Averagemarks < 70){
                        grade = "C";
                    }

                    else if(Averagemarks < 80){
                        grade = "B";
                    }

                    else{
                        grade = "A";
                    }


                    //determine performance
                    if (Averagemarks < 50){
                        Status = "FAIL";
                    }
                    else if (Averagemarks <= 100){
                        Status = "PASS";
                    }

                console.log(`
                    Name:     ${studentName}
                    Total:    ${Totalmarks}
                    Average:  ${Averagemarks}
                    Grade:    ${grade}
                    Status:   ${Status}
                    `) 

                }
                else{
                    console.log("Invalid Name");
                }
            }
    
    else{
        console.log("Invalid Marks");
    }
}
evaluateStudent("Kigen",60,76,50,82,93);