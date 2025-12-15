package com.example.demo.repository;
import com.example.demo.Person;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.web.bind.annotation.CrossOrigin;

@RepositoryRestResource(path="persons")
@CrossOrigin(origins = "http://localhost:4200")
public interface PersonRepository extends JpaRepository<Person,Long>{
Page<Person>findByLastNameContainingIgnoreCase(String lastName, Pageable pageable);
    
}
