import ContactsItem from "./ContactsItem";
import contacts from "@/app/data/contacts.json";

export default function Contacts() {
  return (
    <section className="mt-12">
      <h2 className="text-base font-title  mb-4">Contacts</h2>
      {contacts.map((c, index) => {
        return (
          <ContactsItem
            key={index}
            platform={c.platform}
            username={c.username}
            link={c.link}
          />
        );
      })}
    </section>
  );
}
