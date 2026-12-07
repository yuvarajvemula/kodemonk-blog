import Footer from '@/components/footer';
import Header from '@/components/header';

interface Props {
    children?: React.ReactNode;
}

const AppShell: React.FC<Props> = ({ children = null }) => {
    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    )
}

export default AppShell;