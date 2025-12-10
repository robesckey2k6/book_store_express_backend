# bookstore express backend
## End points / requirements

index
```
endpoint: "/"
type: GET
```

add book
```
endpoint: "/book/add"
type: POST

required Header: Authorization [JWT SES TOKEN]
required Body: 
    title,
    page_numbers,
    author,
    language,
    image_fname (image file name)
```



file upload
```
endpoint: "/file_upload"
type: POST

required Header: Authorization [JWT SES TOKEN]
required body: form-data (file upload)
```

admin_login
```
endpoint: "/adim_login"
type: POST

required body: username, password

returns JWT token
```
