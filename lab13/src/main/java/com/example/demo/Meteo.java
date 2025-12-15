package com.example.demo;

import jakarta.persistence.*;
import java.util.Date;

import org.springframework.data.rest.core.annotation.RestResource;

@Entity
public class Meteo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Double temperature;
    private Double humidity;

    @Temporal(TemporalType.DATE)
    private Date date;

    @ManyToOne
    @JoinColumn(name="location_id")
    @RestResource(path = "location", rel = "location")
    private Location location;

    public Meteo() {}

    public Long getId() { return id; }
    public Double getTemperature() { return temperature; }
    public Double getHumidity() { return humidity; }
    public Date getDate() { return date; }
    public Location getLocation() { return location; }

    public void setTemperature(Double t) { this.temperature = t; }
    public void setHumidity(Double h) { this.humidity = h; }
    public void setDate(Date d) { this.date = d; }
    public void setLocation(Location location) {
    this.location = location;
    }

    @Transient
    private Long locationId;
    public void setLocationId(Long id) {
    this.locationId = id;
    }

}
