<?php
include("db.php");

if(isset($_POST['submit']))
{
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $subject = $_POST['subject'];
    $message = $_POST['message'];

    $sql = "INSERT INTO contact_messages(name,email,phone,subject,message)
            VALUES('$name','$email','$phone','$subject','$message')";

    if(mysqli_query($conn,$sql))
    {
        echo "<script>alert('Message Sent Successfully');</script>";
    }
    else
    {
        echo "<script>alert('Error Sending Message');</script>";
    }
}
?>

<!DOCTYPE html>
<html lang="mr">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>संपर्क</title>

<link rel="stylesheet" href="../css/style.css">
<link rel="stylesheet" href="../css/contact.css">

</head>

<body>

<header class="hero">

<h1>सुवर्ण गाव अभियान बहुउद्देशीय सेवाभावी संस्था</h1>

<p>आमच्याशी संपर्क साधा</p>

</header>


<nav>

<a href="index.php">मुख्य पृष्ठ</a>
<a href="about.php">आमच्याबद्दल</a>
<a href="legal-recognition.php">कायदेशीर मान्यता</a>
<a href="village-initiatives.php">गाव अभियान उपक्रम</a>
<a href="industry-group.php">उद्योग समूह</a>
<a href="government-schemes.php">शासकीय योजना</a>
<a href="downloads.php">डाउनलोड</a>
<a href="contact.php">संपर्क</a>

</nav>


<section class="banner">

<h2>संपर्क</h2>

<p>
अधिक माहितीसाठी किंवा कोणत्याही मदतीसाठी आमच्याशी संपर्क साधा.
</p>

</section>


<div class="container">


<section>

<h2>मुख्य कार्यालय</h2>

<div class="info">


<div class="card">
<h3>📍 कार्यालयाचा पत्ता</h3>

<p>
नगर-मनमाड हायवे,<br>
तहसील रोड, पिंपळस,<br>
ता. राहाता,<br>
जि. अहमदनगर,<br>
महाराष्ट्र - 423109
</p>

</div>


<div class="card">

<h3>📞 फोन</h3>

<p>02423-299040</p>
<p>9403828151</p>
<p>8600196867</p>

</div>


<div class="card">

<h3>📧 ई-मेल</h3>

<p>sgabss.mhs@gmail.com</p>

</div>


<div class="card">

<h3>🕒 कार्यालयीन वेळ</h3>

<p>सोमवार - शनिवार</p>
<p>सकाळी 10:00 ते संध्याकाळी 6:00</p>

</div>


</div>

</section>



<section>

<h2>आम्हाला संदेश पाठवा</h2>


<form method="POST" action="">


<input type="text" name="name" placeholder="आपले नाव" required>


<input type="email" name="email" placeholder="ई-मेल" required>


<input type="tel" name="phone" placeholder="मोबाईल नंबर" required>


<input type="text" name="subject" placeholder="विषय">


<textarea name="message" rows="6" placeholder="आपला संदेश"></textarea>


<button type="submit" name="submit">
संदेश पाठवा
</button>


</form>


</section>



<section>

<h2>आमचे स्थान</h2>


<div class="map">

<iframe

src="https://www.google.com/maps/embed?pb=!1m18"

allowfullscreen=""
loading="lazy">

</iframe>

</div>


</section>



<section>

<h2>Follow Us</h2>

<div class="social">

<a href="#">📘 Facebook</a>

<a href="#">📸 Instagram</a>

<a href="#">▶ YouTube</a>

<a href="#">💬 WhatsApp</a>

</div>

</section>


</div>



<footer>

<p>
© 2026 सुवर्ण गाव अभियान बहुउद्देशीय सेवाभावी संस्था
</p>

</footer>


</body>

</html>