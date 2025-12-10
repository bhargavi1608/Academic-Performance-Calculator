package com.acadamic.performance.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.acadamic.performance.model.Student;
import com.acadamic.performance.service.StudentService;

@Controller
public class HomeController {

    private final StudentService service;

    public HomeController(StudentService service) {
        this.service = service;
    }

    // ✅ Show homepage with list + form
    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("students", service.getAllStudents());
        model.addAttribute("student", new Student()); // form binding
        return "index"; // loads templates/index.html
    }

    // ✅ Add or Update student
    @PostMapping("/students/save")
    public String saveStudent(@ModelAttribute("student") Student student) {
        service.saveStudent(student);
        return "redirect:/"; // refresh page
    }

    // ✅ Load student into form for editing
    @GetMapping("/students/edit/{id}")
    public String editStudent(@PathVariable Long id, Model model) {
        model.addAttribute("student", service.getStudentById(id));
        model.addAttribute("students", service.getAllStudents());
        return "index"; // reuse index.html
    }

    // ✅ Delete student
    @GetMapping("/students/delete/{id}")
    public String deleteStudent(@PathVariable Long id) {
        service.deleteStudent(id);
        return "redirect:/";
    }
}
