export default async function file_upload(req, res) {
    if(!req.file) {
        res.status(400).json({
            message: 'Invalid file upload'
        });
    }

    res.status(200).json({
        message: 'File Uploaded',
        file_name: req.file.filename
    });
};
