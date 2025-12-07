package com.example.MyFullStackProj.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.MyFullStackProj.Exception.UserNotFoundException;
import com.example.MyFullStackProj.Model.User;
import com.example.MyFullStackProj.Repository.UserRepository;

@RestController
public class UserController {

    @Autowired
    private UserRepository userRepo;

    @PostMapping("/user")
    public User PostData(@RequestBody User newuser) {
        return userRepo.save(newuser);
    }

    @GetMapping("/user")
    public List<User> getAllData() {
        return userRepo.findAll();
    }

    @GetMapping("/user/{id}")
    public User getById(@PathVariable Long id) {
        return userRepo.findById(id)
                .orElseThrow(() -> new UserNotFoundException(id));
    }

    @PutMapping("/user/{id}")
    public User updateUser(@RequestBody User newUser, @PathVariable Long id) {
        return userRepo.findById(id)
                .map(user -> {
                    user.setFirstName(newUser.getFirstName());
                    user.setLastName(newUser.getLastName());
                    user.setEmail(newUser.getEmail());
                    return userRepo.save(user);
                }).orElseThrow(() -> new UserNotFoundException(id));
    }

    @DeleteMapping("/user/{id}")
    public String deleteUser(@PathVariable Long id) {
        if (!userRepo.existsById(id)) {
            throw new UserNotFoundException(id);
        }
        userRepo.deleteById(id);
        return "Deleted successfully";
    }
}
