package com.example.demo;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class Location {
    @Id
    @GeneratedValue(strategy=GenerationType.AUTO)
    private Long id;
    private String city;
    private String country;
    @OneToMany(mappedBy = "location", cascade = CascadeType.ALL)
    private List<Meteo> meteoData;
    public Location() {}

    public Long getId() { return id; }
    public String getCity() { return city; }
    public String getCountry() { return country; }
    public List<Meteo> getMeteoData() { return meteoData; }
    
    public void setCity(String city) { this.city = city; }
    public void setCountry(String country) { this.country = country; }
    public void setMeteoData(List<Meteo> meteoData) { this.meteoData = meteoData; }

}
