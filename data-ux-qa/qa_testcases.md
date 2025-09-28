# QA Test Cases for Hackathon HR App

## 1. Login & Signup

| Test Case | Steps | Expected Result |
|-----------|-------|-----------------|
| Login Valid | Enter correct email + password → Click Login | Redirect to Dashboard |
| Login Invalid | Enter wrong password → Click Login | Show error message |
| Empty Fields Login | Leave fields blank → Click Login | Show "Fields required" message |
| Signup New User | Enter valid new details → Submit | Account created + logged in |
| Signup Existing User | Try to register with existing email | Show "User already exists" error |

---

## 2. AI Chat

| Test Case | Steps | Expected Result |
|-----------|-------|-----------------|
| Simple Question | Ask “What is leave policy?” | AI responds with clear HR leave policy |
| Complex Question | Ask “How many leaves + what about maternity leave?” | AI gives multi-part response |
| Invalid Question | Ask “What is my salary?” | AI politely says unavailable |

---

## 3. Questionnaire

| Test Case | Steps | Expected Result |
|-----------|-------|-----------------|
| Load Questions | Navigate to Questionnaire tab | 10 questions load from JSON |
| Fill All Answers | Complete all questions → Submit | Success message shown |
| Partial Answers | Answer some → Submit | Either saved progress or validation message |
| Summary View | After submission → open Summary tab | All answers displayed correctly |

---

## 4. Database

| Test Case | Steps | Expected Result |
|-----------|-------|-----------------|
| Save Answers | Submit questionnaire | Answers saved in DB |
| Retrieve Answers | Login again → open Summary | Previous answers loaded |

---

## 5. UI/UX

| Test Case | Steps | Expected Result |
|-----------|-------|-----------------|
| Navigation | Go Dashboard → Chat → Questionnaire → Summary | Smooth navigation |
| Responsive | Resize browser to mobile view | Layout adjusts properly |
| Error Handling | Disconnect backend API → try submit | User sees error message, not blank page |
