-- ============================================================
-- hospital_db Schema
-- Student Health Record Management System
-- ============================================================

CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- Patient table: core identity of every student-patient
CREATE TABLE Patient (
  patient_id  VARCHAR(20)  NOT NULL,   -- e.g. "STU2024001"
  name        VARCHAR(100) NOT NULL,
  age         INT          NOT NULL,
  blood_group VARCHAR(5),              -- e.g. "A+", "O-"
  PRIMARY KEY (patient_id)
);

-- Visit table: every clinic visit is one row
CREATE TABLE Visit (
  visit_id    INT          NOT NULL AUTO_INCREMENT,
  patient_id  VARCHAR(20)  NOT NULL,
  date        DATE         NOT NULL,
  reason      VARCHAR(255),
  doctor_name VARCHAR(100),
  doctor_id   VARCHAR(40),
  PRIMARY KEY (visit_id),
  FOREIGN KEY (patient_id) REFERENCES Patient(patient_id) ON DELETE CASCADE
);

-- Diagnosis: illnesses noted during a visit
CREATE TABLE Diagnosis (
  diagnosis_id INT  NOT NULL AUTO_INCREMENT,
  visit_id     INT  NOT NULL,
  illness      VARCHAR(150) NOT NULL,
  notes        TEXT,
  PRIMARY KEY (diagnosis_id),
  FOREIGN KEY (visit_id) REFERENCES Visit(visit_id) ON DELETE CASCADE
);

-- Prescription: medicines given during a visit
CREATE TABLE Prescription (
  prescription_id INT NOT NULL AUTO_INCREMENT,
  visit_id        INT NOT NULL,
  medicine        VARCHAR(150) NOT NULL,
  dosage          VARCHAR(100),
  PRIMARY KEY (prescription_id),
  FOREIGN KEY (visit_id) REFERENCES Visit(visit_id) ON DELETE CASCADE
);

-- Test: lab / diagnostic tests ordered during a visit
CREATE TABLE Test (
  test_id   INT NOT NULL AUTO_INCREMENT,
  visit_id  INT NOT NULL,
  test_name VARCHAR(150) NOT NULL,
  result    TEXT,
  PRIMARY KEY (test_id),
  FOREIGN KEY (visit_id) REFERENCES Visit(visit_id) ON DELETE CASCADE
);

-- Surgery: surgeries linked directly to a patient (not a visit)
CREATE TABLE Surgery (
  surgery_id   INT         NOT NULL AUTO_INCREMENT,
  patient_id   VARCHAR(20) NOT NULL,
  surgery_name VARCHAR(200) NOT NULL,
  date         DATE        NOT NULL,
  PRIMARY KEY (surgery_id),
  FOREIGN KEY (patient_id) REFERENCES Patient(patient_id) ON DELETE CASCADE
);

-- Accident: accident records linked to a patient
CREATE TABLE Accident (
  accident_id INT         NOT NULL AUTO_INCREMENT,
  patient_id  VARCHAR(20) NOT NULL,
  description TEXT        NOT NULL,
  date        DATE        NOT NULL,
  PRIMARY KEY (accident_id),
  FOREIGN KEY (patient_id) REFERENCES Patient(patient_id) ON DELETE CASCADE
);

-- Condition: chronic conditions (diabetes, asthma, allergies…)
CREATE TABLE `Condition` (
  condition_id   INT         NOT NULL AUTO_INCREMENT,
  patient_id     VARCHAR(20) NOT NULL,
  condition_name VARCHAR(150) NOT NULL,
  notes          TEXT,
  PRIMARY KEY (condition_id),
  FOREIGN KEY (patient_id) REFERENCES Patient(patient_id) ON DELETE CASCADE
);
