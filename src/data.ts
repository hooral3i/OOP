export interface CodeSnippet {
  id: string;
  title: string;
  category: "Loops" | "Encapsulation" | "Inheritance" | "Polymorphism" | "Basics" | "Theory";
  code: string;
  explanation: string;
  arabicExplanation: string;
  tags: string[];
  sourceFile: "Lecture 3" | "Lecture 4" | "Lecture 5" | "Tutorial 1" | "Tutorial 2" | "Tutorial 3" | "Explanations";
  question: string;
  keywords: string[];
}

export const theoryQuestions = [
  {
    id: "q1",
    type: "MCQ",
    question: "What is the main purpose of Inheritance in OOP?",
    arabicQuestion: "ما هو الهدف الرئيسي من الوراثة في البرمجة كائنية التوجه؟",
    options: [
      "To hide data from the user",
      "To allow code reusability and extension",
      "To create multiple objects of the same class",
      "To speed up the execution of the program"
    ],
    arabicOptions: [
      "إخفاء البيانات عن المستخدم",
      "السماح بإعادة استخدام الكود وتوسيعه",
      "إنشاء كائنات متعددة من نفس الفئة",
      "تسريع تنفيذ البرنامج"
    ],
    correctAnswer: 1
  },
  {
    id: "q2",
    type: "MCQ",
    question: "Which type of polymorphism is also known as Static Polymorphism?",
    arabicQuestion: "أي نوع من تعدد الأشكال يُعرف أيضاً بتعدد الأشكال الساكن (Static Polymorphism)؟",
    options: [
      "Method Overriding",
      "Templates",
      "Function Overloading",
      "Subtyping Polymorphism"
    ],
    arabicOptions: [
      "إعادة تعريف الدوال (Overriding)",
      "القوالب (Templates)",
      "تحميل الدوال بشكل زائد (Overloading)",
      "تعدد الأشكال الفرعي"
    ],
    correctAnswer: 2
  },
  {
    id: "q3",
    type: "Enumeration",
    question: "List three types of Polymorphism.",
    arabicQuestion: "عدد ثلاثة أنواع من تعدد الأشكال (Polymorphism).",
    correctAnswer: ["Ad-hoc Polymorphism", "Parametric Polymorphism", "Subtyping Polymorphism"],
    arabicCorrectAnswer: ["تعدد الأشكال المخصص", "تعدد الأشكال البارامتري", "تعدد الأشكال الفرعي"]
  },
  {
    id: "q4",
    type: "Enumeration",
    question: "List three benefits of Inheritance.",
    arabicQuestion: "عدد ثلاث فوائد للوراثة (Inheritance).",
    correctAnswer: ["Code Reusability", "Reduces Code", "Easy Extension"],
    arabicCorrectAnswer: ["إعادة استخدام الكود", "تقليل الكود", "سهولة التوسيع"]
  },
  {
    id: "q5",
    type: "Explanation",
    question: "Define Hierarchical Inheritance.",
    arabicQuestion: "عرّف الوراثة الهرمية (Hierarchical Inheritance).",
    correctAnswer: "One base class is inherited by two or more derived classes.",
    arabicCorrectAnswer: "وراثة فئة أساسية واحدة من قبل فئتين مشتقتين أو أكثر."
  },
  {
    id: "q6",
    type: "Explanation",
    question: "What is the difference between Base Class and Derived Class?",
    arabicQuestion: "ما الفرق بين الفئة الأساسية (Base Class) والفئة المشتقتة (Derived Class)؟",
    correctAnswer: "Base class is the parent class being inherited, and Derived class is the child class that inherits properties.",
    arabicCorrectAnswer: "الفئة الأساسية هي الفئة الأب التي يتم توريثها، والفئة المشتقتة هي الفئة الابن التي ترث الخصائص."
  }
];

export const snippets: CodeSnippet[] = [
  // --- Tutorial 1 (Simple Classes) ---
  {
    id: "t1-q1",
    title: "Simple Class Test",
    category: "Basics",
    code: `#include <iostream> 
using namespace std; 
 
class Test { 
public: 
    void show() { 
        cout << "Welcome to OOP in C++" << endl; 
    } 
}; 
 
int main() { 
    Test t1; 
    t1.show(); 
    return 0; 
}`,
    explanation: "Basic class definition with a public member function.",
    arabicExplanation: "تعريف كلاس بسيط يحتوي على دالة عامة لطباعة رسالة ترحيبية.",
    tags: ["class", "basics"],
    sourceFile: "Tutorial 1",
    question: "Q1: Write a C++ program to create a simple class called Test and print a message using a function inside the class.",
    keywords: ["simple class", "print a message"]
  },
  {
    id: "t1-q2",
    title: "Student Name Print",
    category: "Basics",
    code: `#include <iostream> 
using namespace std; 
 
class Student { 
public: 
    void printName() { 
        cout << "My name is Ali" << endl; 
    } 
}; 
 
int main() { 
    Student s1; 
    s1.printName(); 
    return 0; 
}`,
    explanation: "Class with a function to print a specific name.",
    arabicExplanation: "كلاس يحتوي على دالة لطباعة اسم معين.",
    tags: ["class", "basics", "name"],
    sourceFile: "Tutorial 1",
    question: "Q2: Write a C++ program to create a class called Student that contains a function to print your name.",
    keywords: ["class called Student", "print your name"]
  },
  {
    id: "t1-q3",
    title: "Book Class Message",
    category: "Basics",
    code: `#include <iostream> 
using namespace std; 
 
class Book { 
public: 
    void show() { 
        cout << "This is a book" << endl; 
    } 
}; 
 
int main() { 
    Book b1; 
    b1.show(); 
    return 0; 
}`,
    explanation: "Simple class definition for a Book with a show function.",
    arabicExplanation: "تعريف كلاس بسيط للكتاب (Book) مع دالة لعرض رسالة.",
    tags: ["class", "basics", "book"],
    sourceFile: "Tutorial 1",
    question: "Q3: Write a C++ program to create a class Book and print a message.",
    keywords: ["class Book", "print a message"]
  },
  {
    id: "t1-q4",
    title: "Student Class with Variables",
    category: "Basics",
    code: `#include <iostream> 
using namespace std; 
 
class Student { 
public: 
    string name; 
    int age; 
 
    void display() { 
        cout << "Name: " << name << endl; 
        cout << "Age: " << age << endl; 
    } 
}; 
 
int main() { 
    Student s1; 
    s1.name = "Zahra"; 
    s1.age = 20; 
 
    s1.display(); 
    return 0; 
}`,
    explanation: "Class with public data members and a display function.",
    arabicExplanation: "كلاس يحتوي على متغيرات عامة (الاسم والعمر) ودالة لعرض هذه البيانات.",
    tags: ["class", "basics", "variables"],
    sourceFile: "Tutorial 1",
    question: "Q4: Write a C++ program to create a class Student with variables name and age, and print them using a function.",
    keywords: ["class Student", "variables name and age", "print them"]
  },

  // --- Tutorial 2 (Loops) ---
  {
    id: "t2-q1",
    title: "Numbers Loop Class",
    category: "Loops",
    code: `#include <iostream> 
using namespace std; 
 
class Numbers { 
public: 
    void printNumbers() { 
        for (int i = 1; i <= 5; i++) { 
            cout << i << endl; 
        } 
    } 
}; 
 
int main() { 
    Numbers n1; 
    n1.printNumbers(); 
    return 0; 
}`,
    explanation: "Using a for loop inside a class method to print a range of numbers.",
    arabicExplanation: "استخدام حلقة تكرار (for loop) داخل دالة في الكلاس لطباعة سلسلة من الأرقام.",
    tags: ["loops", "for-loop"],
    sourceFile: "Tutorial 2",
    question: "Q1: Write a C++ program to create a class Numbers that prints numbers from 1 to 5 using a for loop.",
    keywords: ["class Numbers", "prints numbers from 1 to 5", "for loop"]
  },
  {
    id: "t2-q2",
    title: "Odd Numbers Loop Class",
    category: "Loops",
    code: `#include <iostream> 
using namespace std; 
 
class OddNumbers { 
public: 
    void printOdd() { 
        for (int i = 1; i <= 9; i += 2) { 
            cout << i << endl; 
        } 
    } 
}; 
 
int main() { 
    OddNumbers o1; 
    o1.printOdd(); 
    return 0; 
}`,
    explanation: "Using a for loop to iterate through odd numbers within a class method.",
    arabicExplanation: "استخدام حلقة تكرار (for loop) لطباعة الأرقام الفردية من 1 إلى 9 داخل دالة في الكلاس.",
    tags: ["loops", "odd-numbers", "for-loop"],
    sourceFile: "Tutorial 2",
    question: "Q2: Write a C++ program to create a class OddNumbers that prints odd numbers from 1 to 9 using a for loop.",
    keywords: ["class OddNumbers", "prints odd numbers from 1 to 9", "for loop"]
  },
  {
    id: "t2-q3",
    title: "Sum Range Class",
    category: "Loops",
    code: `#include <iostream> 
using namespace std; 
 
class Sum { 
public: 
    void calculateSum() { 
        int total = 0; 
        for (int i = 1; i <= 5; i++) { 
            total += i; 
        } 
        cout << "Sum: " << total << endl; 
    } 
}; 
 
int main() { 
    Sum s1; 
    s1.calculateSum(); 
    return 0; 
}`,
    explanation: "Calculating the sum of a range of numbers using a for loop within a class method.",
    arabicExplanation: "حساب مجموع سلسلة من الأرقام باستخدام حلقة تكرار (for loop) داخل دالة في الكلاس.",
    tags: ["loops", "sum", "for-loop"],
    sourceFile: "Tutorial 2",
    question: "Q3: Write a C++ program to create a class Sum that calculates the sum of numbers from 1 to 5 using a for loop.",
    keywords: ["class Sum", "calculates the sum of numbers from 1 to 5", "for loop"]
  },
  {
    id: "t2-q4",
    title: "Countdown Class",
    category: "Loops",
    code: `#include <iostream> 
using namespace std; 
 
class Countdown { 
public: 
    void countDown() { 
        for (int i = 10; i >= 1; i--) { 
            cout << i << endl; 
        } 
    } 
}; 
 
int main() { 
    Countdown c1; 
    c1.countDown(); 
    return 0; 
}`,
    explanation: "Using a for loop to perform a countdown from 10 to 1 within a class method.",
    arabicExplanation: "استخدام حلقة تكرار (for loop) للعد التنازلي من 10 إلى 1 داخل دالة في الكلاس.",
    tags: ["loops", "countdown", "for-loop"],
    sourceFile: "Tutorial 2",
    question: "Q4: Write a C++ program to create a class Countdown that prints numbers from 10 to 1 using a for loop.",
    keywords: ["class Countdown", "prints numbers from 10 to 1", "for loop"]
  },
  {
    id: "t2-q5",
    title: "Squares Loop Class",
    category: "Loops",
    code: `#include <iostream> 
using namespace std; 
 
class Squares { 
public: 
    void printSquares() { 
        for (int i = 1; i <= 5; i++) { 
            cout << i * i << endl; 
        } 
    } 
}; 
 
int main() { 
    Squares s1; 
    s1.printSquares(); 
    return 0; 
}`,
    explanation: "Using a for loop to calculate and print the squares of numbers from 1 to 5 within a class method.",
    arabicExplanation: "استخدام حلقة تكرار (for loop) لحساب وطباعة مربعات الأرقام من 1 إلى 5 داخل دالة في الكلاس.",
    tags: ["loops", "squares", "for-loop"],
    sourceFile: "Tutorial 2",
    question: "Q5: Write a C++ program to create a class Squares that prints squares of numbers from 1 to 5 using a for loop.",
    keywords: ["class Squares", "prints squares of numbers from 1 to 5", "for loop"]
  },

  // --- Tutorial 3 (Encapsulation, Inheritance, Polymorphism Overloading/Overriding) ---
  {
    id: "t3-q1",
    title: "Student Encapsulation",
    category: "Encapsulation",
    code: `#include <iostream>
using namespace std;
class Student {
private:
    int age;
public:
    void setAge(int a) { age = a; }
    int getAge() { return age; }
};
int main() {
    Student s1;
    s1.setAge(20);
    cout << "Age: " << s1.getAge() << endl;
    return 0;
}`,
    explanation: "Private variable with public getter and setter.",
    arabicExplanation: "متغير خاص (private) مع دوال عامة للتعيين (setter) والحصول على القيمة (getter).",
    tags: ["private", "encapsulation"],
    sourceFile: "Tutorial 3",
    question: "Q1: Write a C++ program to create a class Student with private variable age and public getter and setter functions.",
    keywords: ["private variable age", "public getter and setter"]
  },
  {
    id: "t3-q2",
    title: "Phone Class Encapsulation",
    category: "Encapsulation",
    code: `#include <iostream> 
using namespace std; 
 
class Phone { 
private: 
    string model; 
 
public: 
    void setModel(string m) { 
        model = m; 
    } 
 
    string getModel() { 
        return model; 
    } 
}; 
 
int main() { 
    Phone p1; 
    p1.setModel("Samsung"); 
    cout << "Model: " << p1.getModel() << endl; 
    return 0; 
}`,
    explanation: "Class with a private string variable and public accessors.",
    arabicExplanation: "كلاس يحتوي على متغير نصي خاص (private) مع دوال عامة للوصول إليه.",
    tags: ["private", "encapsulation", "phone"],
    sourceFile: "Tutorial 3",
    question: "Q2: Write a C++ program to create a class Phone with a private variable model and public getter and setter.",
    keywords: ["class Phone", "private variable model", "getter and setter"]
  },
  {
    id: "t3-q3",
    title: "Vehicle Inheritance",
    category: "Inheritance",
    code: `#include <iostream>
using namespace std;
class Vehicle {
public:
    void start() { cout << "Vehicle started" << endl; }
};
class Car : public Vehicle { };
int main() {
    Car c1;
    c1.start();
    return 0;
}`,
    explanation: "Basic inheritance where a derived class uses a base class function.",
    arabicExplanation: "وراثة بسيطة حيث يستخدم الكلاس المشتق دالة من الكلاس الأساسي.",
    tags: ["inheritance", "base class"],
    sourceFile: "Tutorial 3",
    question: "Q3: Write a C++ program to create a base class Vehicle and derived class Car. Call a function from the base class.",
    keywords: ["base class Vehicle", "derived class Car", "Call a function from the base class"]
  },
  {
    id: "t3-q4",
    title: "Person Student Inheritance",
    category: "Inheritance",
    code: `#include <iostream> 
using namespace std; 
 
class Person { 
public: 
    void info() { 
        cout << "This is a person" << endl; 
    } 
}; 
 
class Student : public Person { 
}; 
 
int main() { 
    Student s1; 
    s1.info(); 
    return 0; 
}`,
    explanation: "Inheritance where a Student class inherits from a Person class.",
    arabicExplanation: "الوراثة حيث يرث كلاس الطالب (Student) من كلاس الشخص (Person).",
    tags: ["inheritance", "basics"],
    sourceFile: "Tutorial 3",
    question: "Q4: Write a C++ program to create a base class Person and derived class Student. Display a function from the base class.",
    keywords: ["base class Person", "derived class Student", "inheritance"]
  },
  {
    id: "t3-q5",
    title: "Shape Circle Inheritance",
    category: "Inheritance",
    code: `#include <iostream> 
using namespace std; 
 
class Shape { 
public: 
    void draw() { 
        cout << "Drawing shape" << endl; 
    } 
}; 
 
class Circle : public Shape { 
public: 
    void area() { 
        cout << "Calculating circle area" << endl; 
    } 
}; 
 
int main() { 
    Circle c1; 
    c1.draw(); 
    c1.area(); 
    return 0; 
}`,
    explanation: "Inheritance where a Circle class inherits from a Shape class and adds its own function.",
    arabicExplanation: "الوراثة حيث يرث كلاس الدائرة (Circle) من كلاس الشكل (Shape) ويضيف دالة خاصة به.",
    tags: ["inheritance", "derived class"],
    sourceFile: "Tutorial 3",
    question: "Q5: Write a C++ program to create a base class Shape and derived class Circle. Add a function in the derived class.",
    keywords: ["base class Shape", "derived class Circle", "inheritance"]
  },
  {
    id: "t3-q6",
    title: "Function Overloading (Sum)",
    category: "Polymorphism",
    code: `#include <iostream>
using namespace std;
class Sum {
public:
    int add(int a, int b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
};
int main() {
    Sum s1;
    cout << "Sum of 2: " << s1.add(2, 3) << endl;
    cout << "Sum of 3: " << s1.add(1, 2, 3) << endl;
    return 0;
}`,
    explanation: "Same function name with different parameter counts.",
    arabicExplanation: "نفس اسم الدالة ولكن بعدد متغيرات مختلف (تحميل زائد).",
    tags: ["overloading", "polymorphism"],
    sourceFile: "Tutorial 3",
    question: "Q6: Write a C++ program to create a class Sum with a function add() overloaded for two integers and three integers.",
    keywords: ["function add() overloaded", "two integers", "three integers"]
  },
  {
    id: "t3-q7",
    title: "Multiply Overloading",
    category: "Polymorphism",
    code: `#include <iostream> 
using namespace std; 
 
class Multiply { 
public: 
    int mul(int a, int b) { 
        return a * b; 
    } 
 
    int mul(int a, int b, int c) { 
        return a * b * c; 
    } 
}; 
 
int main() { 
    Multiply m1; 
    cout << "Multiply 2 numbers: " << m1.mul(2, 3) << endl; 
    cout << "Multiply 3 numbers: " << m1.mul(2, 3, 4) << endl; 
    return 0; 
}`,
    explanation: "Function overloading for multiplication with different parameter counts.",
    arabicExplanation: "تحميل زائد للدالة (Overloading) لعملية الضرب بعدد متغيرات مختلف.",
    tags: ["overloading", "polymorphism"],
    sourceFile: "Tutorial 3",
    question: "Q7: Write a C++ program to create a class Multiply with a function mul() overloaded for two and three numbers.",
    keywords: ["class Multiply", "function mul() overloaded", "two and three numbers"]
  },
  {
    id: "t3-q8",
    title: "Print Overloading",
    category: "Polymorphism",
    code: `#include <iostream> 
using namespace std; 
 
class Print { 
public: 
    void show(int x) { 
        cout << "Integer: " << x << endl; 
    } 
 
    void show(string s) { 
        cout << "String: " << s << endl; 
    } 
}; 
 
int main() { 
    Print p1; 
    p1.show(10); 
    p1.show("Hello"); 
    return 0; 
}`,
    explanation: "Function overloading for different data types (int and string).",
    arabicExplanation: "تحميل زائد للدالة (Overloading) لأنواع بيانات مختلفة (int و string).",
    tags: ["overloading", "polymorphism"],
    sourceFile: "Tutorial 3",
    question: "Q8: Write a C++ program to create a class Print with a function show() overloaded for integer and string.",
    keywords: ["class Print", "function show() overloaded", "integer and string"]
  },
  {
    id: "t3-q9",
    title: "Calculator Overloading",
    category: "Polymorphism",
    code: `#include <iostream> 
using namespace std; 
 
class Calculator { 
public: 
    int calculate(int a, int b) { 
        return a + b; 
    } 
 
    int calculate(int a, int b, int c) { 
        return a * b * c; 
    } 
}; 
 
int main() { 
    Calculator c1; 
    cout << "Addition: " << c1.calculate(2, 3) << endl; 
    cout << "Multiplication: " << c1.calculate(2, 3, 4) << endl; 
    return 0; 
}`,
    explanation: "Function overloading in a Calculator class for addition and multiplication.",
    arabicExplanation: "تحميل زائد للدالة (Overloading) في كلاس Calculator لعمليات الجمع والضرب.",
    tags: ["overloading", "polymorphism", "calculator"],
    sourceFile: "Tutorial 3",
    question: "Q9: Write a C++ program to create a class Calculator with a function calculate() overloaded for addition and multiplication.",
    keywords: ["class Calculator", "function calculate() overloaded", "addition and multiplication"]
  },
  {
    id: "t3-q10",
    title: "Function Overriding (Person/Student)",
    category: "Polymorphism",
    code: `#include <iostream>
using namespace std;
class Person {
public:
    virtual void info() { cout << "This is a person" << endl; }
};
class Student : public Person {
public:
    void info() { cout << "This is a student" << endl; }
};
int main() {
    Person* p1;
    Student s1;
    p1 = &s1;
    p1->info();
    return 0;
}`,
    explanation: "Using virtual functions to override behavior in a derived class.",
    arabicExplanation: "استخدام الدوال الافتراضية لإعادة تعريف السلوك في الكلاس المشتق.",
    tags: ["virtual", "override"],
    sourceFile: "Tutorial 3",
    question: "Q10: Write a C++ program to create a base class Person and derived class Student. Override the function info() in the derived class.",
    keywords: ["base class Person", "derived class Student", "Override the function info()"]
  },
  {
    id: "t3-q11",
    title: "Function Overriding (Employee/Manager)",
    category: "Polymorphism",
    code: `#include <iostream> 
using namespace std; 
 
class Employee { 
public: 
    virtual void work() { 
        cout << "Employee working" << endl; 
    } 
}; 
 
class Manager : public Employee { 
public: 
    void work() { 
        cout << "Manager managing" << endl; 
    } 
}; 
 
int main() { 
    Employee* e1; 
    Manager m1; 
 
    e1 = &m1; 
    e1->work();  // calls derived class function 
 
    return 0; 
}`,
    explanation: "Using virtual functions to override behavior in a derived class (Employee/Manager).",
    arabicExplanation: "استخدام الدوال الافتراضية لإعادة تعريف السلوك في الكلاس المشتق (الموظف والمدير).",
    tags: ["virtual", "override", "employee"],
    sourceFile: "Tutorial 3",
    question: "Q11: Write a C++ program to create a base class Employee and derived class Manager. Override the function work() in the derived class.",
    keywords: ["base class Employee", "derived class Manager", "Override the function work()"]
  },

  // --- Lecture 3 ---
  {
    id: "l3-q1",
    title: "Car Class (Private Members)",
    category: "Basics",
    code: `#include <iostream>
using namespace std;
class Car {
private:
    string brand;
    int year;
public:
    void setData(string b, int y) {
        brand = b;
        year = y;
    }
    void showData() {
        cout << "Car brand: " << brand << ", Year: " << year << endl;
    }
};
int main() {
    Car myCar;
    myCar.setData("Toyota", 2020);
    myCar.showData();
    return 0;
}`,
    explanation: "Lecture 3: Setting and displaying private data members.",
    arabicExplanation: "المحاضرة 3: تعيين وعرض بيانات المتغيرات الخاصة داخل الكلاس.",
    tags: ["private", "setData"],
    sourceFile: "Lecture 3",
    question: "Q1: Create a class Car with private members: brand and year, and public functions to set and display the data.",
    keywords: ["private members: brand and year", "set and display the data"]
  },
  {
    id: "l3-q2",
    title: "Animal Class (Private Members)",
    category: "Basics",
    code: `#include <iostream>
using namespace std;

class Animal {
private:
    string name;
    string type;

public:
    void setData(string n, string t) {
        name = n;
        type = t;
    }

    void showData() {
        cout << "Animal Name: " << name << ", Type: " << type << endl;
    }
};

int main() {
    Animal pet;
    pet.setData("Leo", "Lion");
    pet.showData();
    return 0;
}`,
    explanation: "Lecture 3: Class with private members and public methods for an Animal.",
    arabicExplanation: "المحاضرة 3: كلاس Animal يحتوي على متغيرات خاصة (الاسم والنوع) ودوال عامة لتعيين وعرض البيانات.",
    tags: ["private", "setData", "animal"],
    sourceFile: "Lecture 3",
    question: "Q: Create a class Animal with private members: name and type, and public functions to set and display the data.",
    keywords: ["Animal", "private members: name and type", "set and display the data"]
  },
  {
    id: "l3-q3",
    title: "Student Class (Private Members - ID & Grade)",
    category: "Basics",
    code: `#include <iostream>
using namespace std;

class Student {
private:
    int id;
    float grade;

public:
    void setData(int i, float g) {
        id = i;
        grade = g;
    }

    void showData() {
        cout << "Student ID: " << id << ", Grade: " << grade << endl;
    }
};

int main() {
    Student s1;
    s1.setData(101, 95.5);
    s1.showData();
    return 0;
}`,
    explanation: "Lecture 3: Class with private members (int and float) and public methods for a Student.",
    arabicExplanation: "المحاضرة 3: كلاس Student يحتوي على متغيرات خاصة (رقم التعريف والمعدل) ودوال عامة لتعيين وعرض البيانات.",
    tags: ["private", "setData", "student"],
    sourceFile: "Lecture 3",
    question: "Q: Create a class Student with private members: id and grade, and public functions to set and display the data.",
    keywords: ["Student", "private members: id and grade", "set and display the data"]
  },
  {
    id: "l3-q4",
    title: "Phone Class (Private Members - Model & Price)",
    category: "Basics",
    code: `#include <iostream>
using namespace std;

class Phone {
private:
    string model;
    double price;

public:
    void setData(string m, double p) {
        model = m;
        price = p;
    }

    void showData() {
        cout << "Phone Model: " << model << ", Price: $" << price << endl;
    }
};

int main() {
    Phone myPhone;
    myPhone.setData("iPhone 14", 999.99);
    myPhone.showData();
    return 0;
}`,
    explanation: "Lecture 3: Class with private members (string and double) and public methods for a Phone.",
    arabicExplanation: "المحاضرة 3: كلاس Phone يحتوي على متغيرات خاصة (الموديل والسعر) ودوال عامة لتعيين وعرض البيانات.",
    tags: ["private", "setData", "phone"],
    sourceFile: "Lecture 3",
    question: "Q: Create a class Phone with private members: model and price, and public functions to set and display the data.",
    keywords: ["Phone", "private members: model and price", "set and display the data"]
  },
  {
    id: "l3-q5",
    title: "Book Class (Private Members - Title & Author)",
    category: "Basics",
    code: `#include <iostream>
using namespace std;

class Book {
private:
    string title;
    string author;

public:
    void setData(string t, string a) {
        title = t;
        author = a;
    }

    void showData() {
        cout << "Book Title: " << title << ", Author: " << author << endl;
    }
};

int main() {
    Book myBook;
    myBook.setData("1984", "George Orwell");
    myBook.showData();
    return 0;
}`,
    explanation: "Lecture 3: Class with private members (string) and public methods for a Book.",
    arabicExplanation: "المحاضرة 3: كلاس Book يحتوي على متغيرات خاصة (العنوان والمؤلف) ودوال عامة لتعيين وعرض البيانات.",
    tags: ["private", "setData", "book"],
    sourceFile: "Lecture 3",
    question: "Q5: Create a class Book with private members: title and author, and public functions to set and display the data.",
    keywords: ["Book", "private members: title and author", "set and display the data"]
  },

  // --- Lecture 4 ---
  {
    id: "l4-q1",
    title: "Hierarchical Inheritance",
    category: "Inheritance",
    code: `#include <iostream>
using namespace std;
class Person {
public:
    void show() { cout << "This is a person" << endl; }
};
class Student : public Person {
public:
    void study() { cout << "Student is studying" << endl; }
};
class Teacher : public Person {
public:
    void teach() { cout << "Teacher is teaching" << endl; }
};
int main() {
    Student s;
    Teacher t;
    s.show(); s.study();
    t.show(); t.teach();
    return 0;
}`,
    explanation: "Lecture 4: Multiple classes inheriting from one base class.",
    arabicExplanation: "المحاضرة 4: وراثة هرمية حيث يرث أكثر من كلاس من كلاس أساسي واحد.",
    tags: ["hierarchical", "inheritance"],
    sourceFile: "Lecture 4",
    question: "Q1/ Write in C++ program showing hierarchical inheritance using class Person as base class and Student and Teacher as derived classes.",
    keywords: ["hierarchical inheritance", "Person as base class", "Student and Teacher as derived classes"]
  },
  {
    id: "l4-q2",
    title: "Shape Hierarchical Inheritance",
    category: "Inheritance",
    code: `#include <iostream>
using namespace std;

class Shape
{
public:
    void info()
    {
        cout << "This is a shape" << endl;
    }
};

class Circle : public Shape
{
public:
    void drawCircle()
    {
        cout << "Drawing Circle" << endl;
    }
};

class Rectangle : public Shape
{
public:
    void drawRectangle()
    {
        cout << "Drawing Rectangle" << endl;
    }
};

int main()
{
    Circle c;
    Rectangle r;

    c.info();
    c.drawCircle();

    r.info();
    r.drawRectangle();

    return 0;
}`,
    explanation: "Lecture 4: Hierarchical inheritance with Shape, Circle, and Rectangle.",
    arabicExplanation: "المحاضرة 4: وراثة هرمية توضح كلاس Shape ككلاس أساسي و Circle و Rectangle ككلاسات مشتقة.",
    tags: ["hierarchical", "inheritance", "shape"],
    sourceFile: "Lecture 4",
    question: "Q: Write in C++ program to illustrate hierarchical inheritance where Shape is a base class and Circle and Rectangle are derived classes.",
    keywords: ["hierarchical inheritance", "Shape is a base class", "Circle and Rectangle are derived classes"]
  },

  // --- Lecture 5 ---
  {
    id: "l5-q1",
    title: "Function Overloading (Add)",
    category: "Polymorphism",
    code: `#include <iostream>
using namespace std;
int Add(int a) { return a; }
int Add(int a, int b) { return a + b; }
int Add(int a, int b, int c) { return a + b + c; }
int main() {
    cout << "Add(5) = " << Add(5) << endl;
    cout << "Add(5, 10) = " << Add(5, 10) << endl;
    cout << "Add(5, 10, 15) = " << Add(5, 10, 15) << endl;
    return 0;
}`,
    explanation: "Lecture 5: Ad-hoc polymorphism via function overloading.",
    arabicExplanation: "المحاضرة 5: تعدد الأشكال الساكن عبر تحميل الدوال الزائد.",
    tags: ["overloading", "static binding"],
    sourceFile: "Lecture 5",
    question: "Q1: Change Number of Arguments Problem: Create a function Add that works with 1, 2, or 3 integers.",
    keywords: ["Change Number of Arguments", "1, 2, or 3 integers"]
  },
  {
    id: "l5-q2",
    title: "Function Overloading (Order of Arguments)",
    category: "Polymorphism",
    code: `#include <iostream> 
using namespace std; 
 
class Program { 
public: 
    void test(int a, string s) { 
        cout << "int = " << a << " and string = " << s << endl; 
    } 
    void test(string s, int a) { 
        cout << "string = " << s << " and int = " << a << endl; 
    } 
}; 
 
int main() { 
    Program prog; 
    prog.test(5, "hello"); 
    prog.test("hi", 10); 
    return 0; 
}`,
    explanation: "Lecture 5: Overloading a function by changing the order of parameters.",
    arabicExplanation: "المحاضرة 5: تحميل الدوال الزائد عن طريق تغيير ترتيب البارامترات (int-string أو string-int).",
    tags: ["overloading", "order of arguments"],
    sourceFile: "Lecture 5",
    question: "Q2: Change Order of Arguments Problem: Overload a function test so that the order of parameters can be int-string or string-int.",
    keywords: ["Change Order of Arguments", "int-string or string-int"]
  },
  {
    id: "l5-q3",
    title: "Generic Add Template",
    category: "Polymorphism",
    code: `#include <iostream>
using namespace std;
template <typename T>
T Add(T a, T b) {
    return a + b;
}
int main() {
    cout << "Add int: " << Add(5, 10) << endl;
    cout << "Add double: " << Add(5.5, 2.5) << endl;
    return 0;
}`,
    explanation: "Lecture 5: Parametric polymorphism using templates.",
    arabicExplanation: "المحاضرة 5: تعدد الأشكال البارامتري باستخدام القوالب (Templates).",
    tags: ["templates", "generic"],
    sourceFile: "Lecture 5",
    question: "Q3: Write in C++ a program using template to create a generic function Add that works with different data types such as int and double.",
    keywords: ["template", "generic function Add", "different data types"]
  },
  {
    id: "l5-q4",
    title: "Method Overriding (Animal & Dog)",
    category: "Polymorphism",
    code: `#include <iostream> 
using namespace std; 
 
class Animal { 
public: 
    virtual void sound() { // virtual enables runtime polymorphism 
        cout << "Animal makes a sound" << endl; 
    } 
}; 
 
class Dog : public Animal { 
public: 
    void sound() override { 
        cout << "Dog barks" << endl; 
    } 
}; 
 
int main() { 
    Animal* animal = new Dog(); 
    animal->sound(); // Calls Dog's sound 
    delete animal; 
    return 0; 
}`,
    explanation: "Lecture 5: Dynamic polymorphism using virtual functions and method overriding.",
    arabicExplanation: "المحاضرة 5: تعدد الأشكال الديناميكي باستخدام الدوال الافتراضية (virtual) وإعادة تعريف الدوال (overriding).",
    tags: ["overriding", "virtual", "dynamic binding"],
    sourceFile: "Lecture 5",
    question: "Q4: Write in C++ program to demonstrate method overriding using base class Animal and derived class Dog.",
    keywords: ["method overriding", "Animal as base class", "Dog as derived class"]
  },

  // --- Explanations ---
  {
    id: "exp-inheritance",
    title: "What is Inheritance?",
    category: "Theory",
    code: ``,
    explanation: `Inheritance is a relationship between two or more classes where a derived class inherits properties or methods from (base) classes.

Example:
If we have a class called Animal, other classes like Dog and Cat can inherit its properties such as eating and breathing.

Base Class: This is the class whose properties and methods are inherited by another class. It is also known as the Super Class or Parent Class.

Derived Class: This is the class that inherits properties and methods from the base class(es). It is also referred to as the Sub Class or Child Class.`,
    arabicExplanation: `ما هي الوراثة؟
الوراثة هي علاقة بين فئتين (classes) أو أكثر حيث ترث الفئة المشتقة (derived class) الخصائص أو الدوال من الفئات الأساسية (base classes).

مثال:
إذا كان لدينا فئة تسمى Animal، فيمكن لفئات أخرى مثل Dog و Cat أن ترث خصائصها مثل الأكل والتنفس.

الفئة الأساسية (Base Class): هي الفئة التي يتم وراثة خصائصها ودوالها من قبل فئة أخرى. وتعرف أيضاً بالفئة العليا (Super Class) أو الفئة الأب (Parent Class).

الفئة المشتقة (Derived Class): هي الفئة التي ترث الخصائص والدوال من الفئة (أو الفئات) الأساسية. وتعرف أيضاً بالفئة الفرعية (Sub Class) أو الفئة الابن (Child Class).`,
    tags: ["inheritance", "theory", "oop"],
    sourceFile: "Explanations",
    question: "What is Inheritance? Explain with examples and define Base/Derived classes.",
    keywords: ["Inheritance", "Base Class", "Derived Class", "Animal Example"]
  },
  {
    id: "exp-hierarchical",
    title: "Hierarchical Inheritance",
    category: "Theory",
    code: ``,
    explanation: `Hierarchical Inheritance
In hierarchical inheritance, one base class (Class A) is inherited by two or more derived classes (Class B and Class C).
Hierarchical inheritance occurs when multiple derived classes inherit from a single base class.

Importance of Inheritance
Reduces Code: Inheritance helps in minimizing repetitive code.
Facilitates Program Organization: It allows for better organization of the program structure.
Easy Extension of Existing Classes: It makes it simple to extend current classes with new functionalities.
Code Reusability: Existing code can be reused without rewriting it.`,
    arabicExplanation: `الوراثة الهرمية (Hierarchical Inheritance)
في الوراثة الهرمية، يتم وراثة فئة أساسية واحدة (Class A) من قبل فئتين مشتقتين أو أكثر (Class B و Class C).
تحدث الوراثة الهرمية عندما ترث فئات مشتقة متعددة من فئة أساسية واحدة.

أهمية الوراثة (Importance of Inheritance)
تقليل الكود (Reduces Code): تساعد الوراثة في تقليل تكرار الكود.
تسهيل تنظيم البرنامج (Facilitates Program Organization): تسمح بتنظيم أفضل لهيكل البرنامج.
سهولة توسيع الفئات الموجودة (Easy Extension of Existing Classes): تجعل من السهل توسيع الفئات الحالية بوظائف جديدة.
إعادة استخدام الكود (Code Reusability): يمكن إعادة استخدام الكود الموجود دون الحاجة لإعادة كتابته.`,
    tags: ["inheritance", "hierarchical", "oop", "theory"],
    sourceFile: "Explanations",
    question: "Explain Hierarchical Inheritance with a diagram.",
    keywords: ["Hierarchical Inheritance", "Base Class", "Derived Class"]
  },
  {
    id: "exp-polymorphism",
    title: "Polymorphism",
    category: "Theory",
    code: ``,
    explanation: `Polymorphism
is an object-oriented programming concept that allows a variable, function, or object to take on multiple forms.
It enables developers to write general code that works for multiple types, instead of writing specific code for each type.
Polymorphism improves code reusability, flexibility, and readability.

Types of Polymorphism
1- Ad-hoc Polymorphism (Function Overloading): Allows creating multiple functions with the same name but different signatures (number, type, or order of arguments). Selection of the function happens at compile-time, hence it is also called Static Polymorphism. You cannot overload functions by changing only the return type.

2- Parametric Polymorphism (Templates / Generic Programming): Allows functions or classes to work with any data type. Makes code generic and reusable. Selection still happens at compile-time.

3- Subtyping Polymorphism (Method Overriding / Dynamic Binding): A subclass overrides a method of its superclass. The method called is determined at runtime depending on the object type. Also called Dynamic Polymorphism / Late Binding.`,
    arabicExplanation: `تعدد الأشكال (Polymorphism)
هو مفهوم في البرمجة كائنية التوجه يسمح للمتغيرات أو الدوال أو الكائنات باتخاذ أشكال متعددة.
يمكّن المطورين من كتابة كود عام يعمل مع أنواع متعددة، بدلاً من كتابة كود خاص لكل نوع.
يحسن تعدد الأشكال من إمكانية إعادة استخدام الكود، والمرونة، وسهولة القراءة.

أنواع تعدد الأشكال (Types of Polymorphism)
1- تعدد الأشكال المخصص (Ad-hoc Polymorphism / Function Overloading): يسمح بإنشاء دوال متعددة بنفس الاسم ولكن بتواقيع مختلفة (عدد أو نوع أو ترتيب المعاملات). يتم اختيار الدالة في وقت التجميع (Compile-time)، لذا يسمى أيضاً تعدد الأشكال الساكن (Static Polymorphism). لا يمكنك تحميل الدوال بشكل زائد بتغيير نوع الإرجاع فقط.

2- تعدد الأشكال البارامتري (Parametric Polymorphism / Templates): يسمح للدوال أو الفئات بالعمل مع أي نوع بيانات. يجعل الكود عاماً وقابلاً لإعادة الاستخدام. لا يزال الاختيار يحدث في وقت التجميع.

3- تعدد الأشكال الفرعي (Subtyping Polymorphism / Method Overriding): تقوم الفئة الفرعية بإعادة تعريف دالة من الفئة الأساسية. يتم تحديد الدالة المستدعاة في وقت التشغيل (Runtime) بناءً على نوع الكائن. يسمى أيضاً تعدد الأشكال الديناميكي (Dynamic Polymorphism) أو الربط المتأخر (Late Binding).`,
    tags: ["polymorphism", "theory", "oop"],
    sourceFile: "Explanations",
    question: "What is Polymorphism? Explain its types and importance.",
    keywords: ["Polymorphism", "Ad-hoc", "Parametric", "Subtyping"]
  }
];
